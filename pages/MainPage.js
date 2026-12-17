export class MainPage{
/**
   * @param {import('@playwright/test').Page} page
   */
    constructor(page){
        this.page = page;
        this.sidebarMenu = page.locator('.v-sidebar-menu');
        this.meinOsivMenuItem = this.sidebarMenu.getByText('Mein OSIV');
    }

    /** @param {string} username */
    loggedInUser(username){
        return this.page.getByText(username,{exact: true});
    }
}