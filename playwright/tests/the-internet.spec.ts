import { expect, test } from '@playwright/test';

import { AddRemovePage } from '../pages/AddRemovePage';
import { DropdownPage } from '../pages/DropdownPage';
import { DynamicLoadingPage } from '../pages/DynamicLoadingPage';
import { LoginPage } from '../pages/LoginPage';

const VALID_USER = 'tomsmith';
const VALID_PASSWORD = 'SuperSecretPassword!';

test.describe('The Internet - shared scenarios', () => {
  test('TC01 login with valid credentials', async ({ page }) => {
    const loginPage = await new LoginPage(page).open();
    await loginPage.login(VALID_USER, VALID_PASSWORD);
    await expect(loginPage.flash).toContainText(
      'You logged into a secure area!',
    );
    await expect(page).toHaveURL(/\/secure/);
  });

  test('TC02 login with invalid password', async ({ page }) => {
    const loginPage = await new LoginPage(page).open();
    await loginPage.login(VALID_USER, 'wrongpassword');
    await expect(loginPage.flash).toContainText('Your password is invalid!');
  });

  test('TC03 add and remove element', async ({ page }) => {
    const addRemovePage = await new AddRemovePage(page).open();
    await addRemovePage.addElement();
    await expect(addRemovePage.deleteButtons).toHaveCount(1);
    await addRemovePage.deleteFirst();
    await expect(addRemovePage.deleteButtons).toHaveCount(0);
  });

  test('TC04 dropdown selection', async ({ page }) => {
    const dropdownPage = await new DropdownPage(page).open();
    await dropdownPage.selectByLabel('Option 1');
    await expect(dropdownPage.dropdown).toHaveValue('1');
    await dropdownPage.selectByLabel('Option 2');
    await expect(dropdownPage.dropdown).toHaveValue('2');
  });

  test('TC05 dynamic loading', async ({ page }) => {
    const dynamicLoadingPage = await new DynamicLoadingPage(page).open();
    await dynamicLoadingPage.start();
    await expect(dynamicLoadingPage.finish).toBeVisible({ timeout: 15_000 });
    await expect(dynamicLoadingPage.finish).toContainText('Hello World!');
  });
});
