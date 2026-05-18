export class CartPage {
    constructor(page) {
        this.page = page;
        this.phoneCategory = page.locator("//a[@onclick=\"byCat('phone')\"]")
        this.phoneCategoryproduct = page.locator('a:has-text("Nokia lumia 1520")')
        this.monitorCategory = page.locator("//a[@onclick=\"byCat('monitor')\"]")
        this.monitorCategoryproduct = page.locator('a:has-text("Apple monitor 24)')
        this.cartbutton = page.locator('#cartur')
        this.cartpage=page.locator("//a[@onclick='showcart()']")
        this.placeOrderButton = page.locator("//button[@data-target='#orderModal'] ")
        this.name = page.locator('#name')
        this.country = page.locator('#country')
        this.city = page.locator('#city')
        this.creditCard = page.locator('#card')
        this.month = page.locator('#month')
        this.year = page.locator('#year')
        this.purchaseButton = page.locator("//button[@onclick='purchaseOrder()']")
    }

    async addPhoneProductToCart() {
        await this.phoneCategory.click()
        await this.phoneCategoryproduct.click()
        await this.page.once('dialog', dialog => dialog.accept())
        await this.cartbutton.click()  
        return this
    }

    async addMonitorProductToCart() {
        await this.monitorCategory.click()
        await this.monitorCategoryproduct.click()
        await this.page.once('dialog', dialog => dialog.accept())
        await this.cartbutton.click()  
        return this
    }

    async placeOrder(name, country, city, creditCard, month, year) {

    }
}