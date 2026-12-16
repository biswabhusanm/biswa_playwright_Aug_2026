import {test,expect} from "@playwright/test";
test("verify url of my application",async ({page,login})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.getByAltText("profile picture",{exact:true}).click();

    
    // await page.getByPlaceholder("Username").fill("admin");
    //  await page.getByPlaceholder("Password").fill("admin123");
    //  await page.getByText(" Login ",{exact:true}).nth(1).click();
    //  await page.getByAltText("profile picture").click();
   //getByText,getByPlaceholder,getByLabel,getByAltText,getByRole,getByTitle
    //await page.getByText("Images",{exact:true}).click();
   // await page.getByLabel("Gmail ").click();
  // await page.getByLabel("Search",{exact:true}).fill("biswa");//enter value in textbox
    //expect(page).toHaveURL("https://webdriveruniversity.com/Contact-Us/contactus.html");
    await page.waitForTimeout(5000);


})


test("verify url of my application2",async ({page})=>{
     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  await page.getByAltText("profile picture").click();
 await page.getByText("About",{exact:true}).click();
    
    // await page.getByPlaceholder("Username").fill("admin");
    //  await page.getByPlaceholder("Password").fill("admin123");
    //  await page.getByText(" Login ",{exact:true}).nth(1).click();
    //  await page.getByAltText("profile picture").click();
   //getByText,getByPlaceholder,getByLabel,getByAltText,getByRole,getByTitle
    //await page.getByText("Images",{exact:true}).click();
   // await page.getByLabel("Gmail ").click();
  // await page.getByLabel("Search",{exact:true}).fill("biswa");//enter value in textbox
    //expect(page).toHaveURL("https://webdriveruniversity.com/Contact-Us/contactus.html");
    await page.waitForTimeout(5000);


})