import test, { expect } from "@playwright/test";


test('locator practice chatgpt ques', async ({ page }) => {
    
    await page.goto('https://www.saucedemo.com/');
    let title = await page.title();
    console.log("title : " + title);
    expect(title).toMatch('Swag Labs');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.setDefaultTimeout(1000);

})