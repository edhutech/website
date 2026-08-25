import { handleContactRequest } from './server/contact/handler';

type AssetFetcher = {
  fetch(request: Request): Promise<Response>;
};

type WorkerEnvironment = {
  ASSETS: AssetFetcher;
  CONTACT_RECIPIENT?: string;
  CONTACT_SENDER?: string;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
};

export default {
  async fetch(
    request: Request,
    environment: WorkerEnvironment,
  ): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      return handleContactRequest(request, environment);
    }
    return environment.ASSETS.fetch(request);
  },
};
