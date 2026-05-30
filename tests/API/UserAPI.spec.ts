import { test, expect } from '@playwright/test';
test('Create User', async ({ request }) => {

    const response = await request.post(
        '/users',
        {
            data: {
                name: "Jeet"
            }
        }
    );

    expect(response.status()).toBe(201);
});