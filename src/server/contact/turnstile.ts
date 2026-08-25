import type { ContactFetch } from './types';

type TurnstileResponse = {
  success?: boolean;
};

export const verifyTurnstile = async ({
  request,
  secret,
  token,
}: {
  request: ContactFetch;
  secret: string;
  token: string;
}): Promise<boolean> => {
  const response = await request(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    },
  );

  if (!response.ok) return false;
  const result = (await response.json()) as TurnstileResponse;
  return result.success === true;
};
