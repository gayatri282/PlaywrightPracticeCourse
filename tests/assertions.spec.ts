import test, { expect } from "@playwright/test";



test.describe('retries', () => {
    test.describe.configure({ retries: 3 });
    test('Assertions', async ({ page }) => {
        await page.goto('https://naveenautomationlabs.com/opencart/ui/elementstate.html');
        expect(page.locator('#register-btn')).toBeDisabled();

        await expect(page.locator('#username')).not.toBeEditable();
        await expect(page.locator('#email')).toBeEditable();

        await expect(page.locator('#username')).toBeEditable();
    })
})