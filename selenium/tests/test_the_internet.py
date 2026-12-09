"""The 5 shared scenarios, Selenium + pytest implementation (Page Object Model).

Identical steps and assertions in every framework - see SCENARIOS.md.
"""
import allure

from pages import AddRemovePage, DropdownPage, DynamicLoadingPage, LoginPage

VALID_USER = "tomsmith"
VALID_PASSWORD = "SuperSecretPassword!"


@allure.feature("Login")
def test_tc01_login_with_valid_credentials(driver):
    with allure.step("Open the login page and sign in with valid credentials"):
        page = LoginPage(driver).open().login(VALID_USER, VALID_PASSWORD)
    with allure.step("Verify the secure area is shown"):
        assert "You logged into a secure area!" in page.flash_text()
        assert "/secure" in driver.current_url


@allure.feature("Login")
def test_tc02_login_with_invalid_password(driver):
    with allure.step("Open the login page and sign in with a wrong password"):
        page = LoginPage(driver).open().login(VALID_USER, "wrongpassword")
    with allure.step("Verify the error banner"):
        assert "Your password is invalid!" in page.flash_text()


@allure.feature("Add/Remove Elements")
def test_tc03_add_and_remove_element(driver):
    with allure.step("Open the Add/Remove Elements page and add an element"):
        page = AddRemovePage(driver).open().add_element()
        assert len(page.wait_for_delete_button()) == 1
    with allure.step("Remove the element"):
        page.delete_first().wait_until_no_delete_buttons()
        assert len(page.delete_buttons()) == 0


@allure.feature("Dropdown")
def test_tc04_dropdown_selection(driver):
    with allure.step("Open the dropdown page and select both options"):
        page = DropdownPage(driver).open()
        page.select_by_label("Option 1")
        assert page.selected_value() == "1"
        page.select_by_label("Option 2")
        assert page.selected_value() == "2"


@allure.feature("Dynamic Loading")
def test_tc05_dynamic_loading(driver):
    with allure.step("Open the dynamic loading page and start the loading"):
        page = DynamicLoadingPage(driver).open().start()
    with allure.step("Wait for the hidden element and verify it"):
        assert "Hello World!" in page.finish_text()
