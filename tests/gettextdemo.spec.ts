import {test,expect} from "@playwright/test";
test("verify fetching text from UI scenario",async ({page})=>{
    
    await page.goto("https://webdriveruniversity.com/Contact-Us/contactus.html");
   //const contactustext= await page.getByText("CONTACT US",{exact:true}).innerText();//give only visible text
   const contactustext= await page.getByText("CONTACT US",{exact:true}).textContent();//give along with visible text it will give hidden text as well
   console.log(contactustext,"++++++");
    expect(contactustext).toBe("CONTACT US");
    await page.waitForTimeout(5000);


})
