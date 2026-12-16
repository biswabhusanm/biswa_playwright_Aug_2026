import {test,expect} from "@playwright/test";
test("verify fetching text from UI scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/IFrame/index.html");
     await page.frameLocator("//iframe[@id='frame']").getByText("Our Products",{exact:true}).click();
    await page.waitForTimeout(5000);
    await page.frameLocator("//iframe[@id='frame']").getByText("Cameras",{exact:true}).click();
     await page.waitForTimeout(5000);

})
