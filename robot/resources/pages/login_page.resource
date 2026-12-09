*** Settings ***
Documentation       Page object for the /login page.
Resource            ../common.resource


*** Keywords ***
Open Login Page
    Go To    ${BASE_URL}/login

Login With
    [Arguments]    ${username}    ${password}
    Input Text    id:username    ${username}
    Input Text    id:password    ${password}
    Click Button    css:button[type='submit']

Flash Should Contain
    [Arguments]    ${expected}
    Wait Until Element Is Visible    id:flash    timeout=10s
    Element Should Contain    id:flash    ${expected}
