import { test, expect, describe } from '@playwright/test';

describe('POST /registration-statuses', () => {
  test('Create project status', async ({ request }) => {
    const token = process.env.BEARER_TOKEN;
    const baseUrl = process.env.BASE_URL;
    
    const timestamp = Date.now();
    const payload = {
      nameJp: `testAPI${timestamp}`,
      nameEn: `TESTAPI${timestamp}`
    };

    const response = await request.post(
      `${baseUrl}/registration-statuses`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: payload,
      }
    );

    const responseObject = await response.json();
    console.log('Create status response:', JSON.stringify(responseObject, null, 2));
    
    expect(response.status()).toBe(201);
    
    // Assertions for the response data
    expect(responseObject).toHaveProperty('data');
    expect(responseObject.data).toHaveProperty('id');
    expect(responseObject.data).toHaveProperty('nameJp', `testAPI${timestamp}`);
    expect(responseObject.data).toHaveProperty('nameEn', `TESTAPI${timestamp}`);
    expect(responseObject.data).toHaveProperty('createdAt');
    expect(responseObject.data).toHaveProperty('updatedAt');
    
    // Type and value validations
    expect(typeof responseObject.data.id).toBe('number');
    expect(responseObject.data.id).toBeGreaterThan(0);
    expect(typeof responseObject.data.nameJp).toBe('string');
    expect(typeof responseObject.data.nameEn).toBe('string');
    
    // Timestamp validations
    expect(new Date(responseObject.data.createdAt)).toBeInstanceOf(Date);
    expect(new Date(responseObject.data.updatedAt)).toBeInstanceOf(Date);
    expect(responseObject.data.createdAt).toBe(responseObject.data.updatedAt);
  });

  test('Create project status - Unauthorized (No Token)', async ({ request }) => {
    const baseUrl = process.env.BASE_URL;
    const timestamp = Date.now();
    const payload = {
      nameJp: `testAPI${timestamp}`,
      nameEn: `TESTAPI${timestamp}`
    };

    const response = await request.post(
      `${baseUrl}/registration-statuses`,
      {
        headers: {},
        data: payload,
      }
    );

    // Status code validation
    expect(response.status()).toBe(401);
    expect(response.ok()).toBe(false);
  });

  test('Create project status - Unauthorized (Invalid Token)', async ({ request }) => {
    const baseUrl = process.env.BASE_URL;
    const timestamp = Date.now();
    const payload = {
      nameJp: `testAPI${timestamp}`,
      nameEn: `TESTAPI${timestamp}`
    };

    const response = await request.post(
      `${baseUrl}/registration-statuses`,
      {
        headers: {
          Authorization: 'Bearer invalid-token-xyz',
        },
        data: payload,
      }
    );

    // Status code validation
    expect(response.status()).toBe(401);
    expect(response.ok()).toBe(false);
  });

  test('Create project status - Bad Request (Missing nameJp)', async ({ request }) => {
    const token = process.env.BEARER_TOKEN;
    const baseUrl = process.env.BASE_URL;
    const timestamp = Date.now();
    const payload = {
      nameEn: `TESTAPI${timestamp}`
    };

    const response = await request.post(
      `${baseUrl}/registration-statuses`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: payload,
      }
    );

    // Status code validation
    expect(response.status()).toBe(400);
    expect(response.ok()).toBe(false);
  });

  test('Create project status - Bad Request (Missing nameEn)', async ({ request }) => {
    const token = process.env.BEARER_TOKEN;
    const baseUrl = process.env.BASE_URL;
    const timestamp = Date.now();
    const payload = {
      nameJp: `testAPI${timestamp}`
    };

    const response = await request.post(
      `${baseUrl}/registration-statuses`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: payload,
      }
    );

    // Status code validation
    expect(response.status()).toBe(400);
    expect(response.ok()).toBe(false);
  });
});
