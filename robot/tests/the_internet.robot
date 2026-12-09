*** Settings ***
Documentation       The 5 shared scenarios, Robot Framework (SeleniumLibrary)
...                 implementation, using page-object resource files.
...                 Identical steps and assertions in every framework - see
...                 SCENARIOS.md.
...
...                 Each test opens a fresh browser, matching the Selenium
...                 suite (fresh driver per test). A shared session gets
...                 blocked by Chrome's password-save bubble after TC01.

Resource            ../resources/common.resource
Resource            ../resources/pages/login_page.resource
Resource            ../resources/pages/add_remove_page.resource
Resource            ../resources/pages/dropdown_page.resource
Resource            ../resources/pages/dynamic_loading_page.resource

Test Setup          Open Headless Chrome
Test Teardown       Close Browser


*** Variables ***
${VALID_USER}       tomsmith
${VALID_PASSWORD}   SuperSecretPassword!


*** Test Cases ***
TC01 Login With Valid Credentials
    [Documentation]    Valid user signs in and lands on the secure area.
    Open Login Page
    Login With    ${VALID_USER}    ${VALID_PASSWORD}
    Flash Should Contain    You logged into a secure area!
    Location Should Contain    /secure

TC02 Login With Invalid Password
    [Documentation]    Wrong password is rejected with an error banner.
    Open Login Page
    Login With    ${VALID_USER}    wrongpassword
    Flash Should Contain    Your password is invalid!

TC03 Add And Remove Element
    [Documentation]    Add Element shows a Delete button, Delete removes it.
    Open Add Remove Page
    Add Element
    One Delete Button Should Be Visible
    Delete First Element
    No Delete Buttons Should Remain

TC04 Dropdown Selection
    [Documentation]    Both dropdown options can be selected.
    Open Dropdown Page
    Select Dropdown Option    Option 1
    Selected Value Should Be    1
    Select Dropdown Option    Option 2
    Selected Value Should Be    2

TC05 Dynamic Loading
    [Documentation]    The hidden element appears after Start and reads Hello World!
    Open Dynamic Loading Page
    Start Loading
    Finish Should Show Hello World
