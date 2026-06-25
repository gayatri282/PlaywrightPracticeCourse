import { chromium, Browser, Page } from "@playwright/test";
//storage state
(async () => {
    let browser: Browser = await chromium.launch({ headless: false, channel: 'chrome' });
    let page: Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('testing123@email.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('test@123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForSelector("img[title='naveenopencart']");

    //Context Storage
    await page.context().storageState({path:'globalStorage.json'});
    await browser.close();

})();
