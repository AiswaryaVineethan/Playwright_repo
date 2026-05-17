import{test,expect} from '@playwright/test'
import{LoginPage} from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage'
test('Add a Product to Cart', async ({page})=>{
    const loginpage=new LoginPage(page)
    const addtocart=new InventoryPage(page)
    await loginpage.goto()
    await loginpage.login('standard_user','secret_sauce')
    await addtocart.addaproductbackpack()
    await addtocart.gotocart()
})