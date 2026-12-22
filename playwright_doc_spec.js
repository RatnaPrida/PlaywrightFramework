Day 1
======
Introduction
==============
-->Playwright is an open-source automation framework developed by Microsoft that helps you to test the web application 
-->It is supporting multiple browsers and the execution will happen, reliably and at scalability 

Purpose - Build for End-to-End Testing
=======================================
Using this playwright we can able to test the application end-to-end because we have some powerful features other than the tools.

Supports 
========
Playwright testing tool support for all the browser tool like
--Chromium (Google chrome , Edge)

--Web kit (Safari)

--Firefox

Platform independently 
======================
--It works in all the platform like
	--Windows OS
	--Linux
	--MacOS
Where to run
=============
We can run Locally in our machine and on CI/CD pipeline like GitHub Actions , Jenkins , GitLab

Headless and Headed
===================
Headless(Default) --> we can't see the execution

Headed --> we can see the execution

Build in Tools in Playwright
============================
Mobile emulation:  in Playwright allows for testing web applications as they would appear and behave on various mobile devices without requiring physical hardware. 

Playwright test runner : we have predefined test runner we don't want to depend any other tools for run the frameworks.

Smart wait & auto - waiting
	-->Automatically waits for elements to be visible enabled , etc..

Multiple tabs, frames and user contexts 
	--> Test scenarios involving multiple users or complex navigation 


How to create a playwright project
===================================
Create folder ---> open that folder in cmd ---> npm init playwright@latest --> select JavaScript --> packageName(test) ---> 

Extension for save the playwright test file
============================================
filename.sepc.js
.spec ---> Specification 

npm ---> Node Package Manager (for install some dependency)

npx ---> Node Package Execute (used for execution)

Run the Program
===============
npx playwright test -g "TestName" --headed //---> Using this headed we can see the test executions

npx playwright test -g "TestName" //--->Using this we can't see the test executions


test function
=============
test is a function provide by the playwright framework 

It is used to define the test cases.

g ---> grep --> This flag grep or filter 






Example
=========
import {test} from '@playwright/test'

test('BrowserLaunch' , async({page})=>{
    await page.goto("https://www.facebook.com")
})










 