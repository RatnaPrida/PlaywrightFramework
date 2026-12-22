//Basic Frame
//==================
import { test } from "@playwright/test";
test("basicFrame", async ({ page }) => {
  await page.goto("https://www.omrbranch.com/javatraininginchennaiomr");

  //to access the fun frame
  const javaFrame = page.frameLocator("#java-content");

  //to find the locator for have fun text inside the java frame
  const haveFunText = javaFrame.locator(".why-learnROw");
  console.log(await haveFunText.textContent());
});
//================================================
//Nested Frames
//==============
test('nestedFrames', async({page})=>{
    await page.goto("https://www.omrbranch.com/javatraininginchennaiomr")

    //to find the locator for Automation frame 
    const automationFrame = page.frameLocator("//iframe[@src = 'https://www.omrbranch.com/public/html/automation.html']")

    //to find the locator for Core Java which inside the automation frame 
    const coreJavaFrame = automationFrame.frameLocator("#core-java")

    //to find the locator for OOPS frame which inside the core java frame
    const oopsFrame = coreJavaFrame.frameLocator("#oops")

    //to find the locator for inheritance text which inside the oops frame 
    const inheritanceText = oopsFrame.locator("//li[text() = 'Inheritance']")
    console.log(await inheritanceText.textContent())

})

//==========================================================================================