

Feature: Validate the Adactin Login Page

Scenario: Validation of Login Page with valid credentials
Given user is on Adactin Login Page
When user enters the valid username and valid password
And user click the login button
Then user verify the search hotel page is displayed or not

