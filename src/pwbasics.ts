//IIFE
import { Browser, chromium, firefox, Page, webkit } from "@playwright/test";

(async () => {
    //let browser: Browser = await chromium.launch({ channel: 'chromium', headless: false });
    //let browser: Browser = await chromium.launch({ channel: 'chrome', headless: false });
    //let browser: Browser = await chromium.launch({ executablePath:'brave/opera path',headless: false });

    //firefox:  nightly
   // let browser: Browser = await firefox.launch({headless:false});

    //webkit
    let browser: Browser =await webkit.launch({headless:false})

    let page: Page = await browser.newPage();
    await page.goto('https://www.google.com');
    let title: String = await page.title();
    console.log('title is: ' + title);
    let url: String = page.url();
    console.log('url is: ' + url);
    browser.close();
})();
