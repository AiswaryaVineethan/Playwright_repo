import{test,expect} from '@playwright/test'
test.beforeEach(async({page})=>{
    await page.goto('https://www.saucedemo.com')
})

const validLoginCredentials=require('../utils/testdatacredentials.json')
test('End to End Testing of SauceDemo',async({page})=>{
    const usernameValue=validLoginCredentials.username
    const passwordvalue=validLoginCredentials.password
    const username=page.locator("//input[@id='user-name']")
    await username.fill(usernameValue)
    const password=page.locator("//input[@id='password']")
    await password.fill(passwordvalue)
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
    const addtocartbackpack=page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
    await addtocartbackpack.click()
    await page.goto('https://www.saucedemo.com/cart.html')
    const checkoutbutton=page.locator('#checkout')
    await checkoutbutton.click()
    const firstname=page.locator('#first-name')
    await firstname.fill("Aiswarya")
    const lastname=page.locator('#last-name')
    await lastname.fill("Ayyappadas")
    const zip=page.locator('#postal-code')
    await zip.fill("12345")
    const continuebutton=page.locator('#continue')
    await continuebutton.click()
    const finishbutton=page.locator('#finish')
    await finishbutton.click()
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!')
})