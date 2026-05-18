import { test, expect } from '@playwright/test'
import credentials from '../utils/testdatacredentials.json' assert { type: 'json' }
import { LoginPage } from '../pages/loginPage'
import { CartPage } from '../pages/cartPage'

test('Verify that user is able to add product under phone category to cart successfully', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username, credentials.password)
    const cartPage = new CartPage(page)
    await cartPage.addPhoneProductToCart()
    await cartPage.placeOrder(credentials.name, credentials.country, credentials.city, credentials.creditCard, credentials.month, credentials.year)
    //const alertMessage = await page.locator('.sweet-alert').textContent()
    //expect(alertMessage).toContain('Thank you for your purchase!')
})

test('Verify that user is able to add product under monitors category to cart successfully', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username, credentials.password)
    const cartPage = new CartPage(page)
    //await cartPage.addPhoneProductToCart()
    await cartPage.addMonitorProductToCart()
  //  await cartPage.placeOrder(credentials.name, credentials.country, credentials.city, credentials.creditCard, credentials.month, credentials.year)
    //const alertMessage = await page.locator('.sweet-alert').textContent()
    //expect(alertMessage).toContain('Thank you for your purchase!')
})