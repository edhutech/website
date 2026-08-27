import { describe, expect, it } from 'vitest';
import { serviceDefinitions } from '../../src/modules/services/serviceContent';

describe('service content', () => {
  it('preserves the approved accompaniment commercial terms', () => {
    const modalities = serviceDefinitions.advisory.modalities ?? [];

    expect(modalities.map((modality) => [
      modality.price,
      modality.quarterlyPrice,
      modality.dedication,
    ])).toEqual([
      [
        'USD 500 al mes',
        'USD 450 al mes en modalidad trimestral — USD 1,350 total',
        'Dedicación referencial: hasta 40 horas al mes.',
      ],
      [
        'USD 1,000 al mes',
        'USD 900 al mes en modalidad trimestral — USD 2,700 total',
        'Dedicación referencial: hasta 80 horas al mes.',
      ],
    ]);
  });

  it('includes the approved web solution prices and related projects', () => {
    const web = serviceDefinitions.web;

    expect(web.pricing?.items.map((item) => item.price)).toEqual([
      'Desde USD 300',
      'Desde USD 530',
      'Desde USD 1,025',
      'Desde USD 1,025',
      'Desde USD 735',
      'Desde USD 740',
    ]);
    expect(web.experience?.items?.map((item) => item.projectId)).toEqual([
      'fim-plus',
      'nutri-h-ecommerce',
      'neodoctor',
    ]);
  });

  it('preserves the selected project order and contextual descriptions', () => {
    expect(serviceDefinitions.product.experience?.items?.map((item) => item.projectId)).toEqual([
      'nerv',
      'letymind',
    ]);
    expect(serviceDefinitions.advisory.experience?.items?.map((item) => item.projectId)).toEqual([
      'grupo-romero',
      'letymind',
    ]);
    expect(serviceDefinitions.web.experience?.items?.map((item) => item.projectId)).toEqual([
      'fim-plus',
      'nutri-h-ecommerce',
      'neodoctor',
    ]);
    expect(serviceDefinitions.advisory.experience?.items?.[1].contextDescription).toContain(
      'Cofundé LetyMind',
    );
  });
});
