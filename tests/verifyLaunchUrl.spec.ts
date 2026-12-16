import { test, expect, chromium } from '@playwright/test';
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import testdata from '../testdata/testdata.json';

dotenv.config({path:'testdata/.env'});//loading the dotenv file
 const filePath = path.resolve(process.cwd(), "testdata/testdata.json");

const testData = JSON.parse(
    fs.readFileSync(filePath, "utf-8")
);


// const credentials =btoa("admin:admin");
// test.use({
//   extraHTTPHeaders: {
//     Authorization: `Basic ${credentials}`,
//   },
// });

test.beforeAll("verify url of my application",async ()=>{
    
   console.log("run this suite file")


})

test.beforeEach("launch url",async ({})=>{
  const browser=await chromium.launch();
  const context= await browser.newContext();
 const page= await context.newPage();
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

})




test("verify url of my application with basic auth",async ({page})=>{
   
  
  
    const username=process.env.uname_hrm;
    console.log(username,"++++++");
    const password=process.env.password_hrm;
    console.log(password,"++++++");
    if (!username || !password) {
      throw new Error('uname_hrm and password_hrm must be set in the environment');
    }
   // await page.getByPlaceholder('Username').fill(testdata.userdata.username);
// await page.getByPlaceholder('Password').fill(testdata.userdata.password);

 await page.getByPlaceholder('Username').fill(testData.userdata.username);
await page.getByPlaceholder('Password').fill(testData.userdata.password);
    await page.getByRole('button', { name: 'Login' }).click();
     await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
   await page.waitForLoadState('domcontentloaded');
})


test("verify alert scenario",async ({page})=>{
    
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
test.afterEach("launch url",async ({browser})=>{
   const browser= await browser.chromium();
    const context= await browser.newContext();
 const page= await context.newPage();
await page.close();

})


