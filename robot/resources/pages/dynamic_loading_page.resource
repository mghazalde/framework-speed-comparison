*** Settings ***
Documentation       Page object for the /dynamic_loading/1 page.
Resource            ../common.resource


*** Keywords ***
Open Dynamic Loading Page
    Go To    ${BASE_URL}/dynamic_loading/1

Start Loading
    Click Button    css:#start button

Finish Should Show Hello World
    Wait Until Element Is Visible    id:finish    timeout=15s
    Element Should Contain    id:finish    Hello World!
