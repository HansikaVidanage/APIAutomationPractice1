import { test, expect } from '@playwright/test';
import { promises as fs } from 'fs';
import path from 'path';



test('Retrieve project statuses', async ({ request }) => {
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
  expect(response.status()).toBe(200);
});


