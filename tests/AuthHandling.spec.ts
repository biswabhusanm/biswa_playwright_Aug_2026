import {test,expect} from "@playwright/test";

// const credentials =btoa("admin:admin");
// test.use({
//   extraHTTPHeaders: {
//     Authorization: `Basic ${credentials}`,
//   },
// });
test("verify authentication popup scenario",async ({page})=>{
    
    await page.goto("https://the-internet.herokuapp.com/basic_auth");
   
   
    await page.waitForTimeout(5000);


})

