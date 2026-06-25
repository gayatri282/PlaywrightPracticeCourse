import test from "@playwright/test";

test('Assignment', async ({page})=>{

    await page.goto('https://www.magupdate.co.uk/magazine-subscription/phrr');
    await page.getByRole('radio',{name:'I wish to receive FREE copies'}).click();
    await page.getByRole('textbox',{name:'Title',exact:true}).fill('Magazine');
    await page.getByRole('textbox',{name:'Initials'}).fill('G');
    await page.getByRole('textbox',{name:'Forename'}).fill('G3');
    await page.getByRole('textbox',{name:'Surname'}).fill('G');
    await page.getByPlaceholder('Direct Email').fill('gg@mail.com');
    await page.getByRole('textbox',{name:'Job Title',exact:true}).fill('Engineer');
    await page.getByRole('textbox',{name:'Company Name'}).fill('ABC');
    await page.getByRole('textbox',{name:'Address Line 1'}).fill('123456, nagar');
    await page.getByRole('textbox',{name:'Town'}).fill('BLR');
    await page.locator('#Contact_CountryCode').selectOption('Thailand');
    
    await page.locator('#Question-100034').selectOption('Digital');
    await page.locator('#Question-758').selectOption('Learning & Development/Training Dir/Mgr');
    await page.locator('#Question-759').selectOption('Banking/financial services/insurance');
    await page.getByRole('checkbox',{name:'Relocation'}).check();
    await page.getByRole('checkbox',{name:'Talent'}).check();
    await page.getByRole('checkbox',{name:'Communications'}).check();
    await page.locator("//select[@id='Question-762']").selectOption('1-4');
    await page.locator("//select[@id='Question-763']").selectOption('£5 million-£10 million');

    await page.pause();


})

