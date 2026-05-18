export class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginLink = page.locator('#login2');
        this.username = page.locator('#loginusername');
        this.password = page.locator('#loginpassword');
        this.loginButton = page.locator('button:has-text("Log in")');
    }

    async goto() {
        await this.page.goto('https://www.demoblaze.com/');
        return this;
    }

    async clickLogin(username, password) {
        await this.loginLink.click();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
        return this;
    }
}