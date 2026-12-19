import { test as base, expect } from '@playwright/test';
import { OsivLoginPage } from '../pages/OsivLoginPage.js';
import { MainPage } from '../pages/MainPage.js';

export const test = base.extend({
    loginPage: async({page}, use) => {
        const loginPage = new OsivLoginPage(page);
    await loginPage.goto();      // setup
    await use(loginPage);        // the test runs here
                                 // (teardown would go here)
    },

    mainPage: async ({page}, use) => {
        await use(new MainPage(page));
    }
});

export {expect};