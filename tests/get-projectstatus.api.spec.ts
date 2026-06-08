import { test, expect, describe } from '@playwright/test';
import { promises as fs } from 'fs';
import path from 'path';

describe('GET /registration-statuses', () => {
  test('Retrieve project statuses - Success', async ({ request }) => {
    const token = process.env.BEARER_TOKEN;
    const baseUrl = process.env.BASE_URL;
    const response = await request.get(
      `${baseUrl}/registration-statuses`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const responseObject = await response.json();
    const outputPath = path.resolve(__dirname, '../test-results/registration-statuses.json');
    await fs.writeFile(outputPath, JSON.stringify(responseObject, null, 2), 'utf8');
    console.log(`Saved response JSON to ${outputPath}`);
    
    // Status code validation
    expect(response.status()).toBe(200);
    expect(response.ok()).toBe(true);
  });

  test('Retrieve project statuses - Unauthorized (No Token)', async ({ request }) => {
    const baseUrl = process.env.BASE_URL;
    const response = await request.get(
      `${baseUrl}/registration-statuses`,
      {
        headers: {},
      }
    );

    // Status code validation
    expect(response.status()).toBe(401);
    expect(response.ok()).toBe(false);
  });

  test('Retrieve project statuses - Unauthorized (Invalid Token)', async ({ request }) => {
    const baseUrl = process.env.BASE_URL;
    const response = await request.get(
      `${baseUrl}/registration-statuses`,
      {
        headers: {
          Authorization: 'Bearer invalid-token-xyz',
        },
      }
    );

    // Status code validation
    expect(response.status()).toBe(401);
    expect(response.ok()).toBe(false);
  });
});


