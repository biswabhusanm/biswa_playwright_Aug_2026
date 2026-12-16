import {test,expect} from "@playwright/test";
test("verify autosuggestion scenario",async ({page})=>{
    
    await page.goto("https://www.google.com/");
    await page.getByLabel("Search",{exact:true}).fill("virat");
  //  await page.getByLabel("Google Search",{exact:true}).nth(1).click();
   const suggestionText=await page.locator("//div[@role='presentation']/span/b");
  let countOfSuggestionText=0;
    await expect(suggestionText.first()).toBeVisible();
    countOfSuggestionText=await suggestionText.count();

   for(let i=0;i<countOfSuggestionText;i++)
   {
       const expText=" kohli net worth";
      const actualText= await suggestionText.nth(i).innerText();
      console.log(actualText,"++++++++===========")
      if(actualText.trim()===expText.trim())
      {
      //  await suggestionText.nth(i).click();
      await page.keyboard.press("Enter");
        
        break;
      }

   }
   
    await page.waitForTimeout(5000);


})
