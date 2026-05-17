import{test,expect} from '@playwright/test'
test.beforeEach(async({page})=>{
    await page.goto('https://www.saucedemo.com')
})

const validLoginCredentials=require('../utils/testdatacredentials.json')
test('Login Usig Valid Credential',async({page})=>{
    const usernameValue=validLoginCredentials.username
    const passwordvalue=validLoginCredentials.password
    const username=page.locator("//input[@id='user-name']")
    await username.fill(usernameValue)
    const password=page.locator("//input[@id='password']")
    await password.fill(passwordvalue)
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
   // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page.locator("//span[@data-test='title']")).toHaveText('Products')
})

test.only('Login Using Invalid Credential', async({page})=>{
    const username=page.locator("//input[@id='user-name']")
    await username.fill("InvalidUser")
    const password=page.locator("//input[@id='password']")
    await password.fill("InvalidPassword")
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
    await expect(page.locator("//h3[@data-test='error']")).toContainText("password do not match")

})