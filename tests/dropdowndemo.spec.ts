import {test,expect} from "@playwright/test";
test("verify different dropdown scenario",async ({page})=>{
    
    await page.goto("https://testkru.com/Elements/Dropdowns");
  //  await page.locator("//*[@id='singleSelect']").selectOption("Python");
    await page.locator("//*[@id='multiSelect']").selectOption(["Selenium","Playwright","WebDriverIO"]);
    await page.locator("//*[@id='multiSelect']").innerText();
    // const dropdownDisabled=await page.locator("//*[@id='disabledDropdown']");
   // console.log(dropdownDisabled.isEnabled);

    expect(await page.locator("//*[@id='disabledDropdown']").isDisabled).toBeTruthy();
    expect( await page.locator("//*[@id='singleSelect']").isEnabled).toBeTruthy();
    await page.waitForTimeout(5000);


})
