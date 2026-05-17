import{test,expect} from '@playwright/test'
import{LoginPage} from '../pages/LoginPage'
import {InventoryPage} from '../pages/InventoryPage'
import { Checkout} from '../pages/Checkout'
test('Checkout the Added Product from Cart', async ({page})=>{
    const loginpage=new LoginPage(page)
    const addtocart=new InventoryPage(page)
    const checkout=new Checkout(page)
    await loginpage.goto()
    await loginpage.login('standard_user','secret_sauce')
    await addtocart.addaproductbackpack()
    await addtocart.gotocart()
    await checkout.checkoutbuttonclick()
    await checkout.yourinformationdetails()
    await checkout.finishcheckout()
})