export class SignUpPage {
    constructor(page) {
        this.page = page;
        this.signUpLink = page.locator('#signin2');
        this.username = page.locator('#sign-username');
        this.password = page.locator('#sign-password');
        this.signUpButton = page.locator('button:has-text("Sign up")');
        this.closeButton = page.locator('#signInModal .btn-secondary');
    }

    async goto() {
        await this.page.goto('https://www.demoblaze.com/');
        return this;
    }

    async clickSignUp(username, password) {
        await this.signUpLink.click();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signUpButton.click();
        return this
    }

    async closeSignUp(username, password) {
        await this.signUpLink.click();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.closeButton.click();
        return this
    }
}