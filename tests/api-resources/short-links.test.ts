// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import OursPrivacyPlatform from '@oursprivacy/platform-sdk';

const client = new OursPrivacyPlatform({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource shortLinks', () => {
  test('list', async () => {
    const responsePromise = client.shortLinks.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.shortLinks.list(
        {
          cursor: 'cursor',
          limit: 25,
          nameContains: 'nameContains',
          search: 'search',
          sort: 'NAME_ASC',
          status: 'Disabled',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(OursPrivacyPlatform.NotFoundError);
  });

  test('create', async () => {
    const responsePromise = client.shortLinks.create();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.shortLinks.create(
        {
          code: 'code',
          forwardUtmToDestination: true,
          name: 'Spring Sale QR',
          qr: {
            bgColor: 'bgColor',
            cornerDotStyle: 'square',
            cornerSquareStyle: 'square',
            dotStyle: 'square',
            fgColor: 'fgColor',
            frameShape: 'square',
            gradient: {
              endColor: '#2563EB',
              startColor: '#10B981',
              type: 'linear',
              rotation: 0,
            },
            logo: 'logo',
            logoSizeRatio: 0,
            theme: 'theme',
            transparentBackground: true,
          },
          redirectUrl: 'https://example.com/spring',
          utm: {
            campaign: 'spring_sale',
            content: 'content',
            medium: 'medium',
            source: 'source',
            term: 'term',
          },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(OursPrivacyPlatform.NotFoundError);
  });

  test('retrieve', async () => {
    const responsePromise = client.shortLinks.retrieve('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update', async () => {
    const responsePromise = client.shortLinks.update('id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('delete', async () => {
    const responsePromise = client.shortLinks.delete('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('batch: only required params', async () => {
    const responsePromise = client.shortLinks.batch({ links: [{}] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('batch: required and optional params', async () => {
    const response = await client.shortLinks.batch({
      links: [
        {
          code: 'code',
          forwardUtmToDestination: true,
          name: 'Spring Sale QR',
          qr: {
            bgColor: 'bgColor',
            cornerDotStyle: 'square',
            cornerSquareStyle: 'square',
            dotStyle: 'square',
            fgColor: 'fgColor',
            frameShape: 'square',
            gradient: {
              endColor: '#2563EB',
              startColor: '#10B981',
              type: 'linear',
              rotation: 0,
            },
            logo: 'logo',
            logoSizeRatio: 0,
            theme: 'theme',
            transparentBackground: true,
          },
          redirectUrl: 'https://example.com/spring',
          utm: {
            campaign: 'spring_sale',
            content: 'content',
            medium: 'medium',
            source: 'source',
            term: 'term',
          },
        },
      ],
    });
  });

  test('clone', async () => {
    const responsePromise = client.shortLinks.clone('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('campaignResults: only required params', async () => {
    const responsePromise = client.shortLinks.campaignResults({
      campaign: 'spring_sale',
      from: '2026-06-01',
      to: '2026-06-30',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('campaignResults: required and optional params', async () => {
    const response = await client.shortLinks.campaignResults({
      campaign: 'spring_sale',
      from: '2026-06-01',
      to: '2026-06-30',
      excludeBots: true,
      granularity: 'DAILY',
    });
  });

  test('results: only required params', async () => {
    const responsePromise = client.shortLinks.results('id', { from: '2026-06-01', to: '2026-06-30' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('results: required and optional params', async () => {
    const response = await client.shortLinks.results('id', {
      from: '2026-06-01',
      to: '2026-06-30',
      excludeBots: true,
      granularity: 'DAILY',
    });
  });
});
