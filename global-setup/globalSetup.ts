import { chromium } from '@playwright/test';

async function globalSetup() {

    const browser = await chromium.launch();

    const page = await browser.newPage();

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await page.fill('#username', 'student');
    await page.fill('#password', 'Password123');

    await page.click('#submit');

    await page.context().storageState({
        path: 'auth.json'
    });

    await browser.close();
}

export default globalSetup;