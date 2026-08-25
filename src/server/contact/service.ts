import type { ContactSubmission } from '../../modules/contact/validation';
import type { ContactService, MailProvider } from './types';

const subject = 'Nueva consulta desde Edhutech';

export const createContactService = ({
  provider,
  recipient,
  sender,
}: {
  provider: MailProvider;
  recipient: string;
  sender: string;
}): ContactService => ({
  async send(submission: ContactSubmission): Promise<void> {
    const message = [
      `Nombre: ${submission.name}`,
      `Correo: ${submission.email}`,
      `Necesidad: ${submission.need}`,
      submission.message ? `Mensaje:\n${submission.message}` : undefined,
    ]
      .filter((line): line is string => Boolean(line))
      .join('\n\n');

    await provider.send({
      from: sender,
      to: recipient,
      replyTo: submission.email,
      subject,
      text: message,
    });
  },
});
