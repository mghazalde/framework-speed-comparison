from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select

from .base_page import BasePage


class DropdownPage(BasePage):
    PATH = "/dropdown"

    DROPDOWN = (By.ID, "dropdown")

    def _select(self):
        return Select(self.driver.find_element(*self.DROPDOWN))

    def select_by_label(self, label):
        self._select().select_by_visible_text(label)
        return self

    def selected_value(self):
        return self._select().first_selected_option.get_attribute("value")
