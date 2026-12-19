import {test, expect} from '../fixtures/fixtures.js';

test.describe('OSIV login', () => {

    test('valid user can log in', async({ loginPage, mainPage}) => {
        await loginPage.login(process.env.TEST_USER, process.env.TEST_PASSWORD);

        await expect(mainPage.meinOsivMenuItem).toBeVisible();
        await expect(mainPage.loggedInUser(process.env.TEST_USER)).toBeVisible();
    });
    
    test('wrong password shows an error', async({loginPage}) => {
        await loginPage.login(process.env.TEST_USER,'wrong-password');

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.usernameInput).toBeVisible();
    });
});