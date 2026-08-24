import { getRoutePath } from '@shared/i18n/routes';
import {
  getBreadcrumbListJsonLd,
  getServiceJsonLd,
  type JsonLdObject,
} from '@shared/seo/structuredData';
import type { ServiceDefinition } from './serviceContent';

export const getServiceStructuredData = (
  service: ServiceDefinition,
  site: URL,
): JsonLdObject[] => {
  const serviceUrl = new URL(getRoutePath(service.routeId, 'es'), site).href;
  const servicesUrl = new URL(getRoutePath('services', 'es'), site).href;

  return [
    getBreadcrumbListJsonLd([
      { name: 'Servicios', url: servicesUrl },
      { name: service.eyebrow, url: serviceUrl },
    ]),
    getServiceJsonLd({
      name: service.eyebrow,
      description: service.description,
      url: serviceUrl,
    }),
  ];
};
