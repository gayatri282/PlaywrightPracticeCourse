import { test } from "@playwright/test";


test('register page test', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name:'First Name'}).fill("Elsa");
    await page.getByRole('textbox',{name:'Last Name'}).fill("E");
    await page.getByRole('textbox',{name:'E-Mail'}).fill('test@mail');
    await page.getByRole('button',{name:'Continue'}).click();
    await page.pause();
});