import { Browser, chromium, Page } from "@playwright/test";

(async () => {
    let browser: Browser = await chromium.launch({ channel: 'chrome', headless: false , slowMo: 2000});
    let ctx1 = await browser.newContext();
    let ctx2= await browser.newContext();

    //let page1: Page = await browser.newPage();
    let page1: Page =await ctx1.newPage();
    await page1.goto('http://localhost:3000');
    await page1.getByRole('textbox', { name: 'Enter Username' }).fill('Gaya3');
    await page1.getByRole('button', { name: 'Join Chat' }).click();

    let page2: Page = await browser.newPage();
    await page2.goto('http://localhost:3000');
    await page2.getByRole('textbox', { name: 'Enter Username' }).fill('Suryaa');
    await page2.getByRole('button', { name: 'Join Chat' }).click();


    await page1.getByRole('textbox',{name:'Type a message'}).fill('Hi...');
    await page1.getByRole('button', { name: 'Send' }).click();

    await page2.getByRole('textbox',{name:'Type a message'}).fill('Hello');
    await page2.getByRole('button', { name: 'Send' }).click();

    await page1.getByRole('textbox',{name:'Type a message'}).fill('How u doing');
    await page1.getByRole('button', { name: 'Send' }).click();

    await page2.getByRole('textbox',{name:'Type a message'}).fill('good. how about you');
    await page2.getByRole('button', { name: 'Send' }).click();
    
})();