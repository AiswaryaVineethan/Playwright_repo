import{test,expect} from '@playwright/test'
//Hooks
test.beforeEach('login in Playwright', async({page})=>{
    await page.goto('https://www.saucedemo.com/')
})

const validLoginCredentials=require('../utils/testdatacredentials.json')
test('@smoke Login Usig Valid Credential',async({page})=>{
    const usernameValue=validLoginCredentials.username
    const passwordvalue=validLoginCredentials.password
    const username=page.locator("//input[@id='user-name']")
    await username.fill(usernameValue)
    const password=page.locator("//input[@id='password']")
    await password.fill(passwordvalue)
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
})

test('@smoke Login Using Invalid Credentials', async({page})=>{
    const username=page.locator("//input[@id='user-name']")
    await username.fill("Aiswarya")
    const password=page.locator("//input[@id='password']")
    await password.fill("Aiswarya")
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click() 
})

test('Login using valid username and Invalid password', async({page})=>{
    const usernameValue=validLoginCredentials.username
    const username=page.locator("//input[@id='user-name']")
    await username.fill(usernameValue)
    const password=page.locator("//input[@id='password']")
    await password.fill("Aiswarya")
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
})


test('Login using Invalid username and valid password', async({page})=>{
    const passwordvalue=validLoginCredentials.password
    const username=page.locator("//input[@id='user-name']")
    await username.fill("Aiswarya")
    const password=page.locator("//input[@id='password']")
    await password.fill(passwordvalue)
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
})