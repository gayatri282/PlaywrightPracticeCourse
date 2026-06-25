
import { test, Page } from '@playwright/test'

test('Locator Practice', async ({ page }) => {
    await page.goto("https://testing.qaautomationlabs.com/checkbox.php");
    await page.getByRole("checkbox", { name: 'Check me!' }).check();
    await page.getByRole('checkbox', { name: 'Enable Checkbox 1' }).check();

    await page.goto("https://testing.qaautomationlabs.com/radio-button.php");
    await page.getByRole('radio', { name: 'Female' }).last().click();
    await page.pause();
});

test('textarea Practice', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42');
    let address: string = `
    air view colony,
    Murgeshpalya,
    bengaluru`;

    await page.getByRole('textbox', { name: 'textarea' }).fill(address);
    await page.pause();
})

test('fill with delay, placeholder, image', async ({ page }) => {
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', { name: 'First name' }).pressSequentially('gayatri gode', { delay: 100 });
    await page.getByPlaceholder('Last Name').fill('G3');
    await page.getByPlaceholder('Password', { exact: true }).fill('test123');
    await page.getByPlaceholder('Password Confirm').fill('test123');
    await page.getByAltText('naveenopencart').highlight();
    await page.pause();
})

test('data test id',async ({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html');
    await page.waitForTimeout(500);
    await page.getByTestId('username-input').fill('test');
    await page.pause();
})