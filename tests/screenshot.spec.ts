import test from "@playwright/test";


test('screenshot', async ({ page }, testInfo) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

    await page.screenshot({ path: 'page.png', fullPage: true });
    await page.screenshot({ path: 'page1.png' });
    await page.getByAltText('naveenopencart').screenshot({ path: 'logo.png' });

    await page.screenshot({
        path: 'cust.png',
        fullPage: true,
        type: "jpeg",
        quality: 80,
        omitBackground: true,
        clip: { x: 0, y: 0, width: 600, height: 900 }
    })
    //to print in result
    let screenshot = await page.screenshot();
    await test.info().attach('result', {
        body: screenshot,
        contentType: 'image.png'
    })
    //custom logs
    await testInfo.attach('Register', {
        body: screenshot,
        contentType: 'test.png'
    })
    await page.pause();
});


