// @ts-check
/*import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
*/
import { test } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";
import { LoginPage } from "../POM/LoginPage.js";
import { SearchPage } from "../POM/SearchPage.js";

let base;
test("LoginPageTestFun", async ({}) => {
    base = await BaseClass.BrowserLaunch("Chrome");
    await base.enterAppUrl("https://adactinhotelapp.com/");

    const loginPage = new LoginPage(base.browser, base.context, base.page);
    await loginPage.login("KaleeswaranKaran", "J4RDP4");
    await loginPage.clickLoginButton();

    const searchPage = new SearchPage(base.browser, base.context, base.page);
    await searchPage.searchHotelPage();
    await searchPage.searchHotelField("Sydney", "2 - Two", "08/10/2026", "09/10/2026", "2 - Two");
    await base.wait(6000);
});
