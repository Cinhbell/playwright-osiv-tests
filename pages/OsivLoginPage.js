export class OsivLoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Benutzer' }); 
    this.passwordInput = page.getByRole('textbox', { name: 'Kennwort' }); 
    this.loginButton = page.getByRole('link', { name: 'Anmelden' });  
    this.errorMessage = page.getByText('User Authentication Failed');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
  
}