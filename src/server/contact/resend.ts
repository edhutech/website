import type { ContactFetch, MailMessage, MailProvider } from './types';

export const createResendAdapter = (
  apiKey: string,
  request: ContactFetch,
): MailProvider => ({
  async send(message: MailMessage): Promise<void> {
    const response = await request('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: message.from,
        to: [message.to],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
      }),
    });

    if (!response.ok) throw new Error('Mail provider request failed.');
  },
});
