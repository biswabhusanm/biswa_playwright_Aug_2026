import {test,expect} from "@playwright/test";
test("verify windowhandle scenario",async ({browser})=>{
      
   const context= await browser.newContext();
  const page= await context.newPage();
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    const [page2]=await Promise.all(
        [  context.waitForEvent("page"),page.getByText("OrangeHRM, Inc",{exact:true}).click()])
    
    await page2.waitForLoadState();
    await page2.locator("//li[@class='nav-item nav-item-btn web-menu']/a").click();
    expect(page2).toHaveURL("https://orangehrm.com/book-a-free-demo");

   await page.bringToFront();

   await page.waitForTimeout(5000);
   await page2.bringToFront();
  console.log(await page2.title(),"==========");
  
    await page.waitForTimeout(5000);


})