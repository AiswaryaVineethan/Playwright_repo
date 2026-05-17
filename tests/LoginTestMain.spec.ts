import { getdata } from '../utils/excelreader'
import{test,expect} from '@playwright/test'
import { LoginPageMain } from '../pages/LoginPageMain'
import validLoginCredentials from '../utils/testdatacredentials.json'

const credential=getdata()

test('User Login With Valid Credentials', async ({page})=>{
    for(const data of credential){
    const loginpage=new LoginPageMain(page)
    const inventorypage=await (await loginpage.goto()).login(data.username,data.password)//chaining of pages
    await expect(page.locator("//span[@data-test='title']")).toHaveText('Products')
    }
})

test('User Login With Invalid Credentials',async ({page})=>{
    const loginpage=new LoginPageMain(page)

    await loginpage.goto()
    await loginpage.login('standard_user1','secret_sauce1')
    await expect(page.locator("//h3[@data-test='error']")).toContainText("password do not match")

})

//login using reading credentials from json file(testdatacredentials.json from utils)
test('Login Usig Valid Credential',async({page})=>{
    const user=validLoginCredentials.username
    const pass=validLoginCredentials.password
    const loginpage=new LoginPageMain(page)
    await loginpage.goto()
    await loginpage.login(user,pass)


})