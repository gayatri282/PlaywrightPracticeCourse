import { test, Page, Locator } from "@playwright/test";

test("Navigation", async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register", { waitUntil: 'load' });
    console.log(await page.title());
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await page.goBack();
    console.log(await page.title());
    await page.goForward();

    await page.reload();


})

test('count of links and iterate them', async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let totallinkcount: number = await page.locator('a').count();
    console.log(totallinkcount);
    let links: Locator[] = await page.locator('a').all();
    let count = links.length;
    console.log(count);

    for (let e of links) {
        let text = await e.innerText();
        let hrefval = await e.getAttribute('href');
        console.log(text + ':' + hrefval);
    }

});

test('count of images and iterate them', async ({ page }) => {
    await page.goto("https://www.flipkart.com");

    let images: Locator[] = await page.locator('img').all();
    console.log("length:" + images.length);

    for (let e of images) {
        let altval = await e.getAttribute('alt');
        let srcval = await e.getAttribute('src');
        console.log(altval, ":", srcval);
    }
})

test('link with break', async ({ page }) => {
   
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let locators: Locator[] = await page.locator('a.list-group-item').all();

    for (let e of locators) {
        e.highlight();
       
        if (await e.innerText()=== 'Reward Points') {
            e.click();
            break;
        }
    }

})