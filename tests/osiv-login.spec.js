import { test, expect } from '@playwright/test';
import { OsivLoginPage } from '../pages/OsivLoginPage.js';
import { MainPage } from '../pages/MainPage.js';

test.describe('OSIV Login', () => {
  /** @type {OsivLoginPage} */
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new OsivLoginPage(page);
    await loginPage.goto();
  });

  test('valid user can log in', async ({ page }) => {
    const mainPage = new MainPage(page);

    await loginPage.login(process.env.TEST_USER, process.env.TEST_PASSWORD);

    await expect(mainPage.loggedInUser(process.env.TEST_USER)).toBeVisible();
    await expect(mainPage.meinOsivMenuItem).toBeVisible();
    //await expect(page.getByText(process.env.TEST_USER,{exact: true})).toBeVisible(); // logged in user's name is displayed
    //await expect(page.locator('.v-sidebar-menu').getByText('Mein OSIV')).toBeVisible();
  });

  test('wrong password shows an error', async ({page}) => {
    await loginPage.login(process.env.TEST_USER, 'wrong-password');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();   // still on the login page
  });
});