import test, { Locator } from "@playwright/test";


test('SVG elements', async ({ page }) => {
    await page.goto('https://www.flipkart.com');
    await page.getByRole('textbox', { name: 'Search for Products, Brands and More' }).fill('Macbook');
    await page.getByRole('button', { name: 'Search for Products, Brands and More' }).locator('svg[fill="none"]').click();
    //xpath: //*[local-name()='svg']
})

test('SVG graph element', async ({ page }) => {
    await page.goto("https://petdiseasealerts.org/forecast-map#/%22");
    await page.waitForTimeout(5000);
    let frame = await page.frameLocator('iframe[id*="map-instance"]');
    let count: Locator[] = await frame.locator('g.region').all();
    console.log(count.length);

    for (let e of count) {
        let box = await e.boundingBox();
        let centerX = await box!.x + box!.width / 2;
        let centerY = await box!.y + box!.height / 2;
        await page.mouse.move(centerX, centerY);

        let state = await e.getAttribute('id');
        console.log(state);
        //await page.waitForTimeout(1000);

    }

})

test('SVG ICICI', async ({ page }) => {
    await page.goto('https://www.iciciprulife.com/insurance-guide/financial-planning-tools-calculators/power-compounding-calculator.html');
    await page.waitForURL(/.*power-compounding-calculator.html.*/);
    await page.waitForTimeout(2000);
    let ele: Locator[] = await page.locator('.highcharts-markers .highcharts-point').all();
    console.log("element count: " + ele.length);


    for (let e of ele) {
        let box = await e.boundingBox();
        let centerX = await box!.x + box!.width / 2;
        let centerY = await box!.y + box!.height / 2;
        await page.mouse.move(centerX, centerY);
        let state = await e.getAttribute("d");
        console.log(state);
    }
    



})