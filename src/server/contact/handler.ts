import { validateContactSubmission } from '../../modules/contact/validation';
import { createResendAdapter } from './resend';
import { createContactService } from './service';
import type { ContactEnvironment, ContactFetch } from './types';
import { verifyTurnstile } from './turnstile';

const maxRequestBytes = 12_000;
const jsonHeaders = { 'Content-Type': 'application/json' };

const response = (body: Record<string, unknown>, status: number): Response =>
  new Response(JSON.stringify(body), { status, headers: jsonHeaders });

export const handleContactRequest = async (
  request: Request,
  environment: ContactEnvironment,
  requestFetch: ContactFetch = fetch,
): Promise<Response> => {
  if (request.method !== 'POST') {
    return new Response(null, {
      status: 405,
      headers: { Allow: 'POST' },
    });
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > maxRequestBytes) {
    return response({ ok: false, message: 'La consulta no es válida.' }, 413);
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return response({ ok: false, message: 'La consulta no es válida.' }, 400);
  }

  const validation = validateContactSubmission(input);
  if (!validation.valid) {
    return response({ ok: false, fields: validation.errors }, 400);
  }

  if (!environment.TURNSTILE_SECRET_KEY) {
    return response(
      { ok: false, message: 'No fue posible enviar la consulta.' },
      503,
    );
  }

  let turnstileValid = false;
  try {
    turnstileValid = await verifyTurnstile({
      request: requestFetch,
      secret: environment.TURNSTILE_SECRET_KEY,
      token: validation.data.turnstileToken,
    });
  } catch {
    return response(
      { ok: false, message: 'No fue posible enviar la consulta.' },
      503,
    );
  }

  if (!turnstileValid) {
    return response(
      { ok: false, fields: { form: 'Completa la verificación de seguridad.' } },
      400,
    );
  }

  if (
    !environment.RESEND_API_KEY ||
    !environment.CONTACT_RECIPIENT ||
    !environment.CONTACT_SENDER
  ) {
    return response(
      { ok: false, message: 'No fue posible enviar la consulta.' },
      503,
    );
  }

  try {
    const provider = createResendAdapter(
      environment.RESEND_API_KEY,
      requestFetch,
    );
    const service = createContactService({
      provider,
      recipient: environment.CONTACT_RECIPIENT,
      sender: environment.CONTACT_SENDER,
    });
    await service.send(validation.data);
  } catch {
    return response(
      { ok: false, message: 'No fue posible enviar la consulta.' },
      502,
    );
  }

  return response({ ok: true }, 200);
};
