import test from "@playwright/test";

test.use({ storageState: 'globalStorage.json' })
test('Open Cart', async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/account");
    await page.getByRole('textbox', { name: 'Search' }).fill('galaxy tab');
    await page.locator('//i[@class="fa fa-search"]').click();
    await page.locator(`//span[@id='cart-total']`).click();
    await page.pause();

    await page.close();
})