export class Checkout{
    constructor(page){
        this.page=page
        this.checkoutbutton=page.locator('#checkout')
        this.firstname=page.locator('#first-name')
        this.lastname=page.locator('#last-name')
        this.zip=page.locator('#postal-code')
        this.continuebutton=page.locator('#continue')
        this.finishbutton=page.locator('#finish')
    }

    async checkoutbuttonclick(){
        await this.checkoutbutton.click()
    }

    async yourinformationdetails(){
        await this.firstname.fill("Aiswarya")
        await this.lastname.fill("Ayyappadas")
        await this.zip.fill("1234")
        await this.continuebutton.click()
    }

    async finishcheckout(){
        await this.finishbutton.click()
    }
}