
import {test,expect,chromium} from "@playwright/test";

test.describe('grp1', async ()=>{

test("verify clicking on profile",async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.getByAltText("profile picture",{exact:true}).click();
    await page.waitForTimeout(5000);


})



test("verify about section",async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  await page.getByAltText("profile picture").click();
 await page.getByText("About",{exact:true}).click();
    
    
    await page.waitForTimeout(5000);
})

})

test("verify clicking on profile2 @sanity",async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.getByAltText("",{exact:true}).click();
    await page.waitForTimeout(5000);


})

test("verify about section @regression",async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  await page.getByAltText("profile picture").click();
 await page.getByText("About",{exact:true}).click();
    
    
    await page.waitForTimeout(5000);
})

