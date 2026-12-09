from selenium.webdriver.common.by import By

from .base_page import BasePage


class DynamicLoadingPage(BasePage):
    PATH = "/dynamic_loading/1"

    START_BUTTON = (By.CSS_SELECTOR, "#start button")
    FINISH = (By.ID, "finish")

    def start(self):
        self.driver.find_element(*self.START_BUTTON).click()
        return self

    def finish_text(self):
        return self.wait_for_visible(self.FINISH, timeout=15).text
