*** Settings ***
Documentation       Shared browser setup and base URL for all page objects.
Library             SeleniumLibrary


*** Variables ***
${BASE_URL}         https://the-internet.herokuapp.com


*** Keywords ***
Open Headless Chrome
    [Documentation]    Same browser as the other suites: headless Chrome.
    Open Browser    ${BASE_URL}    chrome
    ...    options=add_argument("--headless=new");add_argument("--no-sandbox");add_argument("--disable-dev-shm-usage")
