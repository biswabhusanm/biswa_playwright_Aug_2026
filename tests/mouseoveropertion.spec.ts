import {test,expect} from "@playwright/test";
test("verify mouseover scenario",async ({page})=>{
    
    await page.goto("https://www.amazon.com/");
    await page.locator("//*[@id='icp-nav-flyout']/a/span/span[2]/div").hover();
    await page.locator("//*[@id='nav-flyout-icp']/div[2]/ul/li[3]/a/span/span[1]").click();
   
    await page.waitForTimeout(5000);


})

test("verify doubleclick scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.getByText("Double Click Me!",{exact:true}).dblclick();

   
    await page.waitForTimeout(5000);


})

test("verify drag and drop scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.getByText("DRAG ME TO MY TARGET!",{exact:true}).dragTo(page.getByText("DROP HERE!",{exact:true}));
    await page.waitForTimeout(5000);


})

test("verify click and hold",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Actions/index.html");
    await page.getByText("Click and Hold!",{exact:true}).click({delay:5000});
    await page.waitForTimeout(5000);


})


test("verify right click scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Contact-Us/contactus.html");
    await page.getByText("CONTACT US",{exact:true}).click({button:"right"});
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(5000);


})

test("verify scrolling scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Scrolling/index.html");
     await page.locator("//*[@id='zone4']").scrollIntoViewIfNeeded();
     await page.waitForTimeout(5000);
})

test("verify alert scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Popup-Alerts/index.html");
    page.on("dialog",async (alert) =>{
            console.log( alert.message(),"+++++", alert.type());
            await alert.accept("text");
        
    })
   await page.locator("//*[@id='button2']").click();

     await page.waitForTimeout(5000);
})

test.only("verify window scenario",async ({browser})=>{
     const context=await browser.newContext();
     const page=await context.newPage();
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  
    
const [newPage]=await Promise.all([
      context.waitForEvent("page"),
     page.getByText("OrangeHRM, Inc",{exact:true}).click(),
   
   
])

 await newPage.waitForLoadState();
 await newPage.locator("//li[@class='nav-item nav-item-btn web-menu']/a").click();
 expect(newPage).toHaveURL("https://orangehrm.com/book-a-free-demo");
  await newPage.waitForTimeout(5000);
 //const page3page=await context.newPage();
 const [page3]=await Promise.all([
      context.waitForEvent("page"),
     newPage.getByAltText("OrangeHRM on Facebook",{exact:true}).click(),
   
   
])
await page3.waitForLoadState();
 const page3title=await page3.title();
 console.log(page3title,"++++++");
 await page3.getByLabel("Close", {exact:true}).click();
 expect(page3).toHaveURL("https://www.facebook.com/OrangeHRM");
 await page3.waitForTimeout(2000);
 await page.bringToFront();
 await page3.waitForTimeout(2000);
 await page3.bringToFront();
 
 await page3.waitForTimeout(2000);
 
})



 




    // await page.waitForTimeout(5000);
 

   


