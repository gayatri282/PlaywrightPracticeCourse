import test, { Browser } from "@playwright/test"


test('Multi window', async ({ browser }) => {
    let ctx = await browser.newContext();
    let page = await ctx.newPage();
    await page.goto('https://orangehrm.com/contact-sales');
    let [childWindow]= await Promise.all([
        ctx.waitForEvent('page'),
        page.getByRole('link', { name: 'About Us' }).click()
    ])
    await childWindow.waitForLoadState();
    let totalcount = ctx.pages().length;
    console.log('count of pages: '+totalcount);
    await  childWindow.bringToFront();
    let title: String = await childWindow.title();
   console.log('title of child window : '+title);
   await childWindow.close();

    await page.bringToFront();
    console.log('parent window title: '+await page.title());
})