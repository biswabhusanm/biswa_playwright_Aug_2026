import {Page,expect} from "@playwright/test";
import {test} from "./fixtures/Loginfixturetest.spec"
import { LoginPage } from "./pages/LoginPage.spec";
import dotenv from "dotenv";
import testdata from '../testdata/testdata.json';
import { DashboardPage } from "./pages/DashboardPage.spec";
dotenv.config({ path: 'testdata/.env' });
test("verifylogin to orangeHrm app",async ({page})=>{
   
  const loginpage=new LoginPage(page);

 const baseUrl= process.env.baseUrl;
 const dashboardUrl=process.env.dashboardUrl;

  if (!baseUrl) {
    throw new Error("baseUrl is not set in the environment");
  }

  if (!dashboardUrl) {
    throw new Error("dashboardUrl is not set in the environment");
  }

await loginpage.enterUrl(baseUrl);
await loginpage.loginToApp(testdata.userdata.username,testdata.userdata.password);
expect(page).toHaveURL(dashboardUrl);


})

test.skip("verify aboutUS CTA functionality in hrm dashboard",async ({loggedinpage})=>{
   
//   const loginpage=new LoginPage(page);
//   const dashbaordpage=new DashboardPage(page);
  
 const baseUrl= process.env.baseUrl;
 const dashboardUrl=process.env.dashboardUrl;

  if (!baseUrl) {
    throw new Error("baseUrl is not set in the environment");
  }

  if (!dashboardUrl) {
    throw new Error("dashboardUrl is not set in the environment");
  }

// await loginpage.enterUrl(baseUrl);
// await loginpage.loginToApp(testdata.userdata.username,testdata.userdata.password);
// expect(page).toHaveURL(dashboardUrl);
// await dashbaordpage.clickProfilePic();
// await dashbaordpage.clickAboutCTA();
await loggedinpage.getByAltText("profile picture",{exact:true}).click();
    await loggedinpage.waitForTimeout(5000);



})

test("verify clicking profile icon in  orangeHrm app",async ({page})=>{
   
  const loginpage=new LoginPage(page);

 const baseUrl= process.env.baseUrl;
 const dashboardUrl=process.env.dashboardUrl;

  if (!baseUrl) {
    throw new Error("baseUrl is not set in the environment");
  }

  if (!dashboardUrl) {
    throw new Error("dashboardUrl is not set in the environment");
  }

await loginpage.enterUrl(baseUrl);
await loginpage.loginToApp(testdata.userdata.username,testdata.userdata.password);
expect(page).toHaveURL(dashboardUrl);
await page.getByAltText("profile picture",{exact:true}).click();
await page.waitForTimeout(5000);

})

test("verify aboutUS orangehrm dropdown CTA functionality in hrm dashboard",async ({page})=>{
   
   const loginpage=new LoginPage(page);
   const dashbaordpage=new DashboardPage(page);
  
 const baseUrl= process.env.baseUrl;
 const dashboardUrl=process.env.dashboardUrl;

  if (!baseUrl) {
    throw new Error("baseUrl is not set in the environment");
  }

  if (!dashboardUrl) {
    throw new Error("dashboardUrl is not set in the environment");
  }

 await loginpage.enterUrl(baseUrl);
 await loginpage.loginToApp(testdata.userdata.username,testdata.userdata.password);
 expect(page).toHaveURL(dashboardUrl);
 await dashbaordpage.clickProfilePic();
 await dashbaordpage.clickAboutCTA();
 await loggedinpage.waitForTimeout(5000);



})
