import {test,expect} from "@playwright/test";
test("verify checkbox scenario",async ({page})=>{
    
    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    await page.locator("//input[@type='checkbox']").nth(0).check();
    expect(await page.locator("//input[@type='checkbox']").nth(0).isChecked()).toBeTruthy();
   
     await page.locator("//input[@type='checkbox']").nth(0).uncheck();
      expect(await page.locator("//input[@type='checkbox']").nth(0).isChecked()).toBeFalsy();
    await page.waitForTimeout(5000);


})

test.only("verify alert scenario",async ({page})=>{
    
    //await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    page.on("dialog",async (alert) =>{
        console.log(  alert.type(),"+++", alert.message());
         alert.accept("test");
      //   alert.dismiss();
        await page.waitForTimeout(5000);


    })
    await page.getByText("Click for JS Prompt",{exact: true}).click()
    
    await page.waitForTimeout(5000);


})