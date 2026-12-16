import { test, expect } from '@playwright/test';

test.beforeAll('this runs only once', async () => {
    console.log('this is before executing script')
 
});

test.beforeEach('this is before executing each test', async ({page}) =>{
     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
})



test("verify clicking on profile",async ({page})=>{

   
    await page.getByAltText("profile picture",{exact:true}).click();
    await page.waitForTimeout(5000);


})


test("verify about section",async ({page})=>{
   
  await page.getByAltText("profile picture").click();
 await page.getByText("About",{exact:true}).click();
    
    
    await page.waitForTimeout(5000);
})

test.afterEach('this is after executing each test', async ({page}) =>{
   console.log("this is execution after each test");
})

test.afterAll('this is after executing after all suite execution complete', async () =>{
   console.log("this is after executing after all suite execution complete");
})





