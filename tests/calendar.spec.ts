import test from "@playwright/test";


test('Calendar', async ({ page }) => {
    await page.goto("https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html");
    await page.locator('#datepicker').click();
    let month = await page.locator("span.ui-datepicker-month").textContent(); //May
    let year = await page.locator("span.ui-datepicker-year").textContent(); //2026
    let currentMonthYear = `${month?.trim()} ${year?.trim()}`
    console.log("current month year: " + currentMonthYear);
    let expectedMonth = 'May 2027';
    while (true) {
        if (currentMonthYear === expectedMonth) {
            await page.getByRole('link', { name: '28', exact: true }).click();
            break;
        }
        else {
            await page.getByTitle('Next').click();
            await page.waitForTimeout(500);
            month = await page.locator('span.ui-datepicker-month').textContent();
            year = await page.locator('span.ui-datepicker-year').textContent();
            currentMonthYear = `${month?.trim()} ${year?.trim()}`;
            console.log("Expected month year: " + currentMonthYear);
        }
    }

    await page.pause();
})


test('webtable pagination with single selection test', async ({ page }) => {

    await page.goto('http://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html');

    await page.locator('#datepicker').click();

    let month = await page.locator('span.ui-datepicker-month').textContent();//May
    let year = await page.locator('span.ui-datepicker-year').textContent();//2026

    let currentMonthYear = `${month?.trim()} ${year?.trim()}` //May 2026
    console.log(currentMonthYear);

    let expectedMonthYear = "December 2028";

    while (true) {
        if (currentMonthYear === expectedMonthYear) {
            //select the date:
            await page.getByRole('link', { name: '21', exact: true }).click();
            break;
        }
        else {
            //click on next icon:
            await page.getByTitle('Next').click();
            //await page.waitForTimeout(500);
            month = await page.locator('span.ui-datepicker-month').textContent();//May
            year = await page.locator('span.ui-datepicker-year').textContent();//2026
            currentMonthYear = `${month?.trim()} ${year?.trim()}` //May 2026
            console.log(currentMonthYear);

        }

    }

    await page.pause();

});