//StepDefinition(Folder)/LoginStepDefinition.js

import {Given , When , Then} from '@cucumber/cucumber'
//import { BaseClass } from '../BaseClass/BaseClass.js'
import { LoginPage } from '../POM/LoginPage.js'
import { SearchPage } from '../POM/SearchPage.js'
import { BaseClass } from '../BaseClass/BaseClass.js'

let base
Given('user is on Adactin Login Page' , {timeout : 30000} , async function() {
    base = await BaseClass.browserLaunch("Chrome")
    await base.enterAppUrl("https://adactinhotelapp.com/")
})

When('user enters the valid username and valid password' , async function() {
    const login = new LoginPage(base.browser , base.context , base.page)
    await login.login("KaleeswaranKaran" , "J4RDP4")
})

When('user click the login button' , async function() {
     const login = new LoginPage(base.browser , base.context , base.page)
     await login.clickLoginButton()
})
Then('user verify the search hotel page is displayed or not' ,async function() {
    const serachPage = new SearchPage(base.browser , base.context , base.page)
    await serachPage.searchHotelPage()
})