import {test,expect} from "@playwright/test";
test("verify checkbox scenario",async ({page})=>{
    
    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    await page.locator("//input[@type='checkbox']").nth(0).check();
    expect(await page.locator("//input[@type='checkbox']").nth(0).isChecked()).toBeTruthy();
   
     await page.locator("//input[@type='checkbox']").nth(0).uncheck();
      expect(await page.locator("//input[@type='checkbox']").nth(0).isChecked()).toBeFalsy();
    await page.waitForTimeout(5000);


})
