import { test } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";

let base;
test("LoginPageTestFun", async ({}) => {
  base = await BaseClass.browserLaunch("Chrome");
  await base.enterAppUrl("https://www.omrbranch.com");
  await base.elementFill("#email", "Karan@gmail.com");
  await base.elementFill("#pass", "Karan@123");
  await base.wait(3000);
});