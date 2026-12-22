import { expect } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";

export class LoginPage extends BaseClass {
    constructor(browser, context, page) {
        super(browser, context, page);
        //locators For Login Page
        this.txtUserName = "#username"
        this.txtPassword = "#password"
        this.btnLogin = "#login"
        this.errorMessage = ".auth_error"
    }

    async login(userName, password){
        //await this.elementFill(this.txtUserName, userName)
        await this.elementFill(this.txtUserName,userName)
        await this.elementFill(this.txtPassword, password)
    }

    async clickLoginButton(){
      await this.elementclick(this.btnLogin)
      }

    async errorMessages(){
        const errorText = await this.elementGetText(this.errorMessage)
        expect(errorText).toContain("Invalid login details")
        console.log("Error Message Verified")
    }
}



/*import { chromium, firefox, webkit } from "@playwright/test";
import XLSX from "xlsx";

export class BaseClass {
  /**
   *
   * @param {import ("@playwright/test").Browser} browser
   * @param {import ("@playwright/test").BrowserContext} context
   * @param {import ("@playwright/test").Page} page
   */
/*
  constructor(browser, context, page) {
    this.browser = browser;
    this.context = context;
    this.page = page;
  }

  static async browserLaunch(browserType) {
    let browser;
    switch (browserType) {
      case "Chrome":
        browser = await chromium.launch({ headless: false });
        break;
      case "FireFox":
        browser = await firefox.launch({ headless: false });
        break;
      case "WebKit":
        browser = await webkit.launch({ headless: false });
        break;

      default:
        break;
    }
    const context = await browser.newContext();
    const page = await context.newPage();
    return new BaseClass(browser, context, page);
  }

  //close browser
  async closeBrowser() {
    await this.page.close();
  }

  //URL Launch
  async enterAppUrl(url) {
    await this.page.goto(url);
  }

  //findlocator
  //const email = page.locator("#email")
  findLocator(loc) {
    return this.page.locator(loc);
  }

  //fill
  //await email.fill("Karan@gmail.com")
  async elementFill(loc, data) {
    await this.findLocator(loc).fill(data);
  }

  //click
  async elementclick(loc) {
    this.findLocator(loc).click();
  }

  //textContent
  async elementGetText(loc) {
    await this.findLocator(loc).textContent();
  }

  //title
  async elementGetTitile() {
    return await this.page.title();
  }

  //hover
  async elementHover(loc) {
    await this.findLocator(loc).hover();
  }

  //double click
  async elementDoubleclick(loc) {
    await this.findLocator(loc).dblclick();
  }

  //right click
  async elementRightClick(loc) {
    this.findLocator(loc).click({ button: "right" });
  }

  //screenshotFullPage
  async screenShotFullPage(path) {
    await this.page.screenshot({ path: path, fullPage: true });
  }

  async wait(sec) {
    await this.page.waitForTimeout(sec);
  }

  async waitForSelector(loc) {
    await this.page.waitForSelector(loc);
  }

  async elementValue(loc) {
    return this.findLocator(loc).inputValue();
  }

  //dropDown
  async selectByIndex(loc, index) {
    await this.findLocator(loc).selectOption({ index: index });
  }
  async selectByValue(loc , value){
    await this.findLocator(loc).selectOption({value : value})
  }
  async selectByLabel(loc , text){
    await this.findLocator(loc).selectOption({label : text})
  }
  //excel Read 
  getCellData(filePath , sheetName , index , property){
    const workBook = XLSX.readFile(filePath)
    const sheet = workBook.Sheets[sheetName]
   const jsonData =  XLSX.utils.sheet_to_json(sheet)
  }
}
*/