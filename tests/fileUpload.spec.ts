import test from "@playwright/test";


test('file upload', async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");
    await page.locator("#single-file").setInputFiles("Test.txt");
    await page.pause();

})



test('file upload without type',async ({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");
    let [fileUpload]=await  Promise.all([
        page.waitForEvent('filechooser'),
        page.locator('#custom-upload-btn').click()
    ])
    await fileUpload.setFiles('test.txt');
    await page.pause();

})

test('file upload assignment', async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/upload");
    await page.locator("#fileInput").setInputFiles("Test.txt");
    await page.pause();
    await page.locator('#fileInput').isVisible();
    await page.locator('').waitFor({})

})