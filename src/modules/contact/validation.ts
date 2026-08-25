export const contactNeeds = [
  'Construcción de productos',
  'Acompañamiento de producto',
  'Soluciones web',
  'Formación',
] as const;

export type ContactNeed = (typeof contactNeeds)[number];

export type ContactSubmission = {
  name: string;
  email: string;
  need: ContactNeed;
  message?: string;
  turnstileToken: string;
  website?: string;
};

export type ContactValidation =
  | { valid: true; data: ContactSubmission }
  | { valid: false; errors: Record<string, string> };

const maxNameLength = 100;
const maxEmailLength = 254;
const maxMessageLength = 3000;
const allowedKeys = new Set([
  'name',
  'email',
  'need',
  'message',
  'turnstileToken',
  'website',
]);

const asString = (value: unknown): string =>
  typeof value === 'string' ? value.trim() : '';

export const validateContactSubmission = (
  input: unknown,
): ContactValidation => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, errors: { form: 'La consulta no es válida.' } };
  }

  const record = input as Record<string, unknown>;
  const unexpectedKey = Object.keys(record).find(
    (key) => !allowedKeys.has(key),
  );
  if (unexpectedKey) {
    return { valid: false, errors: { form: 'La consulta no es válida.' } };
  }

  const name = asString(record.name);
  const email = asString(record.email).toLowerCase();
  const need = asString(record.need);
  const message = asString(record.message);
  const turnstileToken = asString(record.turnstileToken);
  const website = asString(record.website);
  const errors: Record<string, string> = {};

  if (!name) errors.name = 'Escribe tu nombre.';
  else if (name.length > maxNameLength) errors.name = 'El nombre es muy largo.';

  if (!email) errors.email = 'Escribe tu correo.';
  else if (
    email.length > maxEmailLength ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = 'Escribe un correo válido.';
  }

  if (!contactNeeds.includes(need as ContactNeed)) {
    errors.need = 'Selecciona una opción válida.';
  }

  if (message.length > maxMessageLength) {
    errors.message = 'El mensaje es muy largo.';
  }

  if (!turnstileToken) errors.form = 'Completa la verificación de seguridad.';
  if (website) errors.form = 'La consulta no es válida.';

  if (Object.keys(errors).length > 0) return { valid: false, errors };

  return {
    valid: true,
    data: {
      name,
      email,
      need: need as ContactNeed,
      ...(message ? { message } : {}),
      turnstileToken,
      ...(website ? { website } : {}),
    },
  };
};

export const contactLimits = {
  maxNameLength,
  maxEmailLength,
  maxMessageLength,
} as const;
