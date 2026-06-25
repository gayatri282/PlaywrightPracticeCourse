import test, { Locator } from "@playwright/test";


test('Webtable single Pagination', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');

    while (true) {
        let isUserPresent = page.getByRole('cell', { name: 'sawyer_nova' }).first().isVisible();
        if (await isUserPresent) {
            await page.locator('#dataTable tr').filter({ hasText: 'sawyer_nova' }).first().locator('input[type="checkbox"]').check();
            break;
        }
        else {
            let nextButton = page.getByRole('button', { name: '›' });
            nextButton.click();
            let disable = await nextButton.isDisabled();
            if (disable) {
                console.log("pagination is over....");
                break;
            }
        }
    }
    await page.pause();

})


test('Multiple selection', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html');
    while (true) {
        let allChecks = await page.locator('table#dataTable tr').filter({ hasText: 'john_doe' }).locator('input[type="checkbox"])').all();
        for (let e of allChecks) {
            await e.check();
        }
    }



})