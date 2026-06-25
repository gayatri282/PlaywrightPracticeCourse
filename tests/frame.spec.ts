import { test, Page, Locator, Frame } from "@playwright/test";
test('frames', async ({ page }) => {
    await page.goto("https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/");
    await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
    await page.frameLocator('frame-one748593425').getByRole('textbox', { name: 'Location' }).fill('bengaluru');
    await page.pause();


})


test('multiple frames', async ({ page }) => {
    await page.goto("https://www.londonfreelance.org/courses/frames/index.html");
    let count: Number = page.frames().length;
    console.log('count of frames: ' + count);
    let frames: Frame[] = page.frames();
    for (let e of frames) {
        let frameName = e.name();
        let url = e.url();
        console.log(frameName, ' :', url);
    }

})


test('Nested frames', async ({ page }) => {
    await page.goto("https://www.dezlearn.com/nested-iframes-example/");
    let parentFrame = page.frameLocator('#parent_iframe');
    let childFrame = page.frameLocator('#iframe1');
    await childFrame.getByRole('button', { name: 'Click Here' }).check();
    let childtext =await childFrame.locator('#processing').textContent();
    console.log(childtext);
    await parentFrame.getByRole('button', { name: 'Click Here' }).click();
    let parentText: String=await childFrame.locator('#processing').innerText();
    console.log(parentText);
})