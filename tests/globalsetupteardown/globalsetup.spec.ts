import {test as setup} from "@playwright/test";

setup("verify global setup",async ({page})=>{
    
    await page.goto("https://the-internet.herokuapp.com/basic_auth");
   
     console.log("this is setup file")
    await page.waitForTimeout(5000);


})