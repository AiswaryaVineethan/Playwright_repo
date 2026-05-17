export class InventoryPage{
    constructor(page){
        this.page=page
        this.addtocartbackpack=page.locator('#add-to-cart-sauce-labs-backpack')
    }

    async addaproductbackpack(){
        this.addtocartbackpack.click()
        return this
    }
    async gotocart(){
        await this.page.goto('https://www.saucedemo.com/cart.html')
        return this
    }
}