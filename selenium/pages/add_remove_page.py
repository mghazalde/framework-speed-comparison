from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

from .base_page import BasePage


class AddRemovePage(BasePage):
    PATH = "/add_remove_elements/"

    ADD_BUTTON = (By.XPATH, "//button[text()='Add Element']")
    DELETE_BUTTON = (By.CLASS_NAME, "added-manually")

    def add_element(self):
        self.driver.find_element(*self.ADD_BUTTON).click()
        return self

    def delete_buttons(self):
        return self.driver.find_elements(*self.DELETE_BUTTON)

    def wait_for_delete_button(self):
        return WebDriverWait(self.driver, 10).until(
            EC.presence_of_all_elements_located(self.DELETE_BUTTON)
        )

    def delete_first(self):
        self.wait_for_delete_button()[0].click()
        return self

    def wait_until_no_delete_buttons(self):
        WebDriverWait(self.driver, 10).until(
            EC.invisibility_of_element_located(self.DELETE_BUTTON)
        )
        return self
