import { test, expect } from '@playwright/test';

test('ES Drupal - login', async ({ page }) => {
    //await page.goto('https://www.stg.ok-cloud.net/user/login/alternative');
    await page.goto('https://www-cf.qa.ok-cloud.net/es/user/login/alternative');

    await page.getByRole('textbox', { name: 'Username *' }).fill('devadmin');
    await page.getByRole('textbox', { name: 'Password *' }).fill('OKsom0sM4ch0ke!');
    await page.getByRole('button', { name: 'Log in' }).click();

    const links = page.locator("[href*='/admin/config/development/environment-indicator']");
    const linksCount = await links.count();
    const names = [];

    for (let i = 0; i < linksCount; i++) {
        names.push(await links.nth(i).textContent());
    }

    console.log(links, linksCount);
    console.log(names);

});
