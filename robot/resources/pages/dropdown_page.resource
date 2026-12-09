*** Settings ***
Documentation       Page object for the /dropdown page.
Resource            ../common.resource


*** Keywords ***
Open Dropdown Page
    Go To    ${BASE_URL}/dropdown

Select Dropdown Option
    [Arguments]    ${label}
    Select From List By Label    id:dropdown    ${label}

Selected Value Should Be
    [Arguments]    ${expected}
    ${value}=    Get Selected List Value    id:dropdown
    Should Be Equal    ${value}    ${expected}
