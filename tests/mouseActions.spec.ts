import test from "@playwright/test";

test('right click/context click', async ({ page }) => {
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    await page.getByText('right click me', { exact: true }).click({ button: 'right' });
    await page.getByText('Copy', { exact: true }).click();
    await page.pause();


})

test('Mouse hover', async ({ page }) => {
    await page.goto('https://www.spicejet.com/');
    await page.getByText('Travel Policies', { exact: true }).hover();
    await page.getByText('Passenger Rights', { exact: true }).waitFor({ state: 'visible' });
    await page.getByText('Passenger Rights', { exact: true }).click();
    await page.pause();
})


test('drag and drop', async ({ page }) => {
    await page.goto("http://jqueryui.com/resources/demos/droppable/default.html");
    let drag = page.locator('#draggable');
    let drop = page.locator('#droppable');
    await drag.dragTo(drop);
    await page.pause();

})

test('keyboard actions', async ({ page }) => {
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

    let firstname = page.getByRole('textbox', { name: 'First Name' });
    await firstname.fill("test");

    await page.keyboard.press('Tab');
    await page.keyboard.type("testing");

    await page.keyboard.press('Tab');
    await page.keyboard.type("testing@mail.com");

    await page.keyboard.press('Tab');
    await page.keyboard.type('223331133');

    await page.keyboard.press('Tab');
    await page.keyboard.type("test@123");

    await page.keyboard.press('Tab');
    await page.keyboard.type('test@123');


    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowDown');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');


    await page.pause();

})