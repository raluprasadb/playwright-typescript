import { expect } from '@playwright/test';
import { test } from '../../fixtures/testFixture';

test('Verify Login', async ({ page, loginPage }) => {

    await page.goto('/');

    await loginPage.login(
        "admin",
        "admin123"
    );

    await expect(page).toHaveURL(/dashboard/);
});