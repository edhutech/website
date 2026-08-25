import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  contactNeeds,
  contactLimits,
  validateContactSubmission,
} from '../../src/modules/contact/validation';

const formSource = readFileSync(
  new URL('../../src/modules/contact/ContactForm.astro', import.meta.url),
  'utf8',
);
const pageSource = readFileSync(
  new URL('../../src/modules/contact/ContactPage.astro', import.meta.url),
  'utf8',
);

describe('Spanish contact contract', () => {
  it('keeps the exact approved fields and options', () => {
    expect(contactNeeds).toEqual([
      'Construcción de productos',
      'Acompañamiento de producto',
      'Soluciones web',
      'Formación',
    ]);
    expect(formSource).toContain('Nombre');
    expect(formSource).toContain('Correo');
    expect(formSource).toContain('¿En qué necesitas ayuda?');
    expect(formSource).toContain('Cuéntame brevemente sobre tu proyecto');
    expect(formSource).toContain('Enviar consulta');
    expect(formSource).not.toContain('WhatsApp');
    expect(formSource).not.toContain('href="#"');
    expect(pageSource).toContain('Conversemos sobre tu proyecto.');
  });

  it('normalizes valid input and keeps the message optional', () => {
    const result = validateContactSubmission({
      name: '  Edhú Nuñez ',
      email: '  EDHU@example.com ',
      need: 'Formación',
      message: '  Necesito apoyo. ',
      turnstileToken: 'token',
    });

    expect(result).toEqual({
      valid: true,
      data: {
        name: 'Edhú Nuñez',
        email: 'edhu@example.com',
        need: 'Formación',
        message: 'Necesito apoyo.',
        turnstileToken: 'token',
      },
    });
  });

  it('rejects missing, invalid, unsupported, oversized, and unexpected input', () => {
    expect(validateContactSubmission({ turnstileToken: 'token' }).valid).toBe(false);
    expect(
      validateContactSubmission({
        name: 'Name',
        email: 'invalid',
        need: 'Other',
        turnstileToken: 'token',
      }),
    ).toMatchObject({ valid: false, errors: { email: expect.any(String), need: expect.any(String) } });
    expect(
      validateContactSubmission({
        name: 'Name',
        email: 'name@example.com',
        need: 'Formación',
        message: 'x'.repeat(contactLimits.maxMessageLength + 1),
        turnstileToken: 'token',
      }),
    ).toMatchObject({ valid: false, errors: { message: expect.any(String) } });
    expect(
      validateContactSubmission({
        name: 'Name',
        email: 'name@example.com',
        need: 'Formación',
        turnstileToken: 'token',
        recipient: 'attacker@example.com',
      }),
    ).toMatchObject({ valid: false, errors: { form: expect.any(String) } });
  });
});
