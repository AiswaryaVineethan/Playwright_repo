import { getdata } from '../utils/excelreader'
import{test,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'

const credential=getdata()

test('User Login With Valid Credentials', async ({page})=>{
    for(const data of credential){
    const loginpage=new LoginPage(page)
    const inventorypage=await (await loginpage.goto()).login(data.username,data.password)//chaining of pages
    await expect(page.locator("//span[@data-test='title']")).toHaveText('Products')
    }
})

test('User Login With Invalid Credentials',async ({page})=>{
    const loginpage=new LoginPage(page)

    await loginpage.goto()
    await loginpage.login('standard_user1','secret_sauce1')
    await expect(page.locator("//h3[@data-test='error']")).toContainText("password do not match")

})