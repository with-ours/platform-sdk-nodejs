// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import OursPrivacyPlatform from '@oursprivacy/platform-sdk';

const client = new OursPrivacyPlatform({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource queryDispatches', () => {
  test('capabilities', async () => {
    const responsePromise = client.queryDispatches.capabilities();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('breakdown: only required params', async () => {
    const responsePromise = client.queryDispatches.breakdown({
      breakdown: '{"timeGrain":"DAY","dimensions":["DESTINATION","STATUS"]}',
      input: '{"version":1,"from":"2026-11-01","to":"2026-11-07","eventNames":["Lead"]}',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('breakdown: required and optional params', async () => {
    const response = await client.queryDispatches.breakdown({
      breakdown: '{"timeGrain":"DAY","dimensions":["DESTINATION","STATUS"]}',
      input: '{"version":1,"from":"2026-11-01","to":"2026-11-07","eventNames":["Lead"]}',
    });
  });

  test('facetValues: only required params', async () => {
    const responsePromise = client.queryDispatches.facetValues({
      input: '{"from":"2026-11-01","to":"2026-11-07","dimension":"REASON"}',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('facetValues: required and optional params', async () => {
    const response = await client.queryDispatches.facetValues({
      input: '{"from":"2026-11-01","to":"2026-11-07","dimension":"REASON"}',
    });
  });

  test('propertySuggestions', async () => {
    const responsePromise = client.queryDispatches.propertySuggestions();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('propertySuggestions: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.queryDispatches.propertySuggestions(
        { input: '{"destinationTypes":["Facebook"]}' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(OursPrivacyPlatform.NotFoundError);
  });
});
