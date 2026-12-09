*** Settings ***
Documentation       Page object for the /add_remove_elements page.
Resource            ../common.resource


*** Keywords ***
Open Add Remove Page
    Go To    ${BASE_URL}/add_remove_elements/

Add Element
    Click Button    xpath://button[text()='Add Element']

Delete First Element
    Click Button    css:.added-manually

One Delete Button Should Be Visible
    Wait Until Element Is Visible    css:.added-manually    timeout=10s
    Page Should Contain Element    css:.added-manually    limit=1

No Delete Buttons Should Remain
    Wait Until Page Does Not Contain Element    css:.added-manually    timeout=10s
