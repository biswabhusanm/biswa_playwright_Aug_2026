import { test, expect } from '@playwright/test';

test('file upload scenario', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.setInputFiles("//*[@id='file-upload']", ["tests/src/demo.txt","tests/src/demo2.txt"]);
  await page.locator("//*[@id='file-submit']").click();
  await page.waitForTimeout(5000);

});

test.only('file download scenario', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/download');
  const [downloadpages]=await Promise.all([
    page.waitForEvent("download"),
    page.getByText("sample.csv",{exact:true}).click()
  ])
    
 await downloadpages.saveAs("src/" + downloadpages.suggestedFilename());

  await page.waitForTimeout(5000);

});

