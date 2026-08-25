import type { ContactSubmission } from '../../modules/contact/validation';

export type MailMessage = {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
};

export interface MailProvider {
  send(message: MailMessage): Promise<void>;
}

export interface ContactService {
  send(submission: ContactSubmission): Promise<void>;
}

export type ContactEnvironment = {
  CONTACT_RECIPIENT?: string;
  CONTACT_SENDER?: string;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
};

export type ContactFetch = (
  input: string,
  init?: RequestInit,
) => Promise<Response>;
