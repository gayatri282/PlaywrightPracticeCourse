import { test, Page } from '@playwright/test'

test('locator chaining',async ({page})=>{
    await page.goto("https://qavbox.github.io/demo/webtable/");
    
    let list: string [] = await page.locator('#table02').locator('tr').filter({hasText:'Cara Stevens'}).
                        locator('td').allInnerTexts();
    for(let e of list){
        console.log(list);
    }

    let rowCount: number = await page.locator('#table02 tr').count();
    console.log(rowCount);
}); 

