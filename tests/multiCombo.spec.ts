//https://www.espncricinfo.com/series/ipl-2026-1510719/chennai-super-kings-vs-mumbai-indians-44th-match-1529287/full-scorecard

import test, { Page } from "@playwright/test";

test('multi box', async ({ page }) => {
    await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");
    await page.locator('#justAnInputBox').click();
    multipleCheckBox(page, ['choice 2', 'choice 2 3', 'choice 5','choice 6 2 3']);
    await page.pause();
    async function multipleCheckBox(page: Page, choice: String[]): Promise<void>{
        for (let e of choice) {
            await page.locator('span.comboTreeItemTitle').filter({ hasText: `${e}` }).first().click();
        }
    } 
})


    

test('Dropdown', async ({ page }) => {
    await page.goto("https://orangehrm.com/contact-sales");
    await page.getByRole('combobox', { name: 'Country' }).selectOption('Canada');
    await page.pause();

})
