export class ProductPage {
    constructor(page) {
        this.page = page;
        this.product1 = page.locator('a:has-text("Samsung galaxy s6")')
        this.addtocartbutton = page.locator("//a[@onclick='addToCart(1)']")
    }

    async selectProduct() {
        await this.product1.click()
        await this.page.once('dialog', dialog => dialog.accept())
        await this.addtocartbutton.click()
        return this
    }
}