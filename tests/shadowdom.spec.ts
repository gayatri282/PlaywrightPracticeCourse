import { test, Page, Locator, Frame } from "@playwright/test";
test('Shadow DOM', async ({ page }) => {
    //single element
    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
    await page.locator('single-shadow-element').locator('button').click();

    //3 level
    let ele = await page.locator('outer-shadow-element').locator('inner-shadow-element');
    let text: String = await ele.innerText();
    console.log(text);
    ele.locator('#inner-input').fill("testing");
    await page.pause();
})  