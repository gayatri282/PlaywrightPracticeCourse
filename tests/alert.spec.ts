import test from "@playwright/test";


test('Js Alerts', async ({ page }) => {
    
    page.on('dialog', async ( alert ) => {
        if (alert.type()==='alert')
            await alert.accept();
    })

    page.on('dialog', async(popup)=>{
        if(popup.type()==='confirm')
            await popup.accept();
        //await popup.dismiss();
    })


    page.on('dialog', async(popup)=>{
        if(popup.type()==='prompt')
            await popup.accept('Testing');
            console.log(popup.message());
    })

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await page.pause();

    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
    await page.getByRole('button',{name:'Click for JS Prompt'}).click();
    
});