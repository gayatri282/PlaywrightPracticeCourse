import test, { expect } from "@playwright/test";
import fs from 'fs';

test('file download', async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/download",{waitUntil:'load'});
    let [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link', { name: 'test-file.txt' }).click()
    ]);
    await page.pause();
    expect(await download.failure()).toBeNull();
    //get file name
    console.log("file download ",download.suggestedFilename());
    
    //to save in diff path
    let filepath ='./downloads/'+download.suggestedFilename();

    //verify file exists
    expect(fs.existsSync(filepath)).toBeTruthy();

    //file size
    let filesize = fs.statSync('filepath').size;
    console.log("file size: ", filesize);
    expect(filesize).toBeGreaterThan(0);

    await page.pause();
})

