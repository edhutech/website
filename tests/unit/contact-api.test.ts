import { describe, expect, it } from 'vitest';
import { handleContactRequest } from '../../src/server/contact/handler';
import type { ContactFetch } from '../../src/server/contact/types';

const environment = {
  CONTACT_RECIPIENT: 'contact@edhutech.com',
  CONTACT_SENDER: 'website@edhutech.com',
  RESEND_API_KEY: 'test-resend-key',
  TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
};

const requestBody = {
  name: 'Edhú Nuñez',
  email: 'visitor@example.com',
  need: 'Construcción de productos',
  message: 'Necesito construir una primera versión.',
  turnstileToken: 'turnstile-token',
};

const responseFor = (url: string, status = 200): Response =>
  url.includes('siteverify')
    ? Response.json({ success: true }, { status })
    : Response.json({ id: 'email-id' }, { status });

describe('contact API boundary', () => {
  it('validates Turnstile and sends controlled Resend data', async () => {
    const requests: Array<{ url: string; init?: RequestInit }> = [];
    const request: ContactFetch = async (url, init) => {
      requests.push({ url, init });
      return responseFor(url);
    };
    const result = await handleContactRequest(
      new Request('https://edhutech.com/api/contact', {
        method: 'POST',
        body: JSON.stringify(requestBody),
        headers: { 'Content-Type': 'application/json' },
      }),
      environment,
      request,
    );

    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({ ok: true });
    expect(requests.map(({ url }) => url)).toEqual([
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      'https://api.resend.com/emails',
    ]);
    const resendBody = JSON.parse(String(requests[1]?.init?.body));
    expect(resendBody).toMatchObject({
      from: environment.CONTACT_SENDER,
      to: [environment.CONTACT_RECIPIENT],
      reply_to: requestBody.email,
      subject: 'Nueva consulta desde Edhutech',
    });
  });

  it('returns controlled responses for validation, Turnstile, and provider failures', async () => {
    const invalid = await handleContactRequest(
      new Request('https://edhutech.com/api/contact', {
        method: 'POST',
        body: JSON.stringify({ ...requestBody, need: 'Other' }),
      }),
      environment,
      async () => responseFor('siteverify'),
    );
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toMatchObject({ ok: false, fields: { need: expect.any(String) } });

    const turnstileFailure = await handleContactRequest(
      new Request('https://edhutech.com/api/contact', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      }),
      environment,
      async (url) =>
        url.includes('siteverify')
          ? Response.json({ success: false })
          : responseFor(url),
    );
    expect(turnstileFailure.status).toBe(400);
    expect(await turnstileFailure.json()).toMatchObject({ ok: false });

    const providerFailure = await handleContactRequest(
      new Request('https://edhutech.com/api/contact', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      }),
      environment,
      async (url) =>
        url.includes('siteverify')
          ? responseFor(url)
          : responseFor(url, 500),
    );
    expect(providerFailure.status).toBe(502);
    expect(await providerFailure.json()).toEqual({
      ok: false,
      message: 'No fue posible enviar la consulta.',
    });
  });

  it('does not expose a provider response when configuration is incomplete', async () => {
    const result = await handleContactRequest(
      new Request('https://edhutech.com/api/contact', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      }),
      { TURNSTILE_SECRET_KEY: 'test-turnstile-secret' },
      async () => responseFor('siteverify'),
    );

    expect(result.status).toBe(503);
    expect(await result.json()).toEqual({
      ok: false,
      message: 'No fue posible enviar la consulta.',
    });
  });
});
