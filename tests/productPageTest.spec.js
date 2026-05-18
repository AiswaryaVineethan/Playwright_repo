import { test, expect } from '@playwright/test'
import credentials from '../utils/testdatacredentials.json' assert { type: 'json' }
import { LoginPage } from '../pages/loginPage'
import { ProductPage } from '../pages/productPage'

test('Verify that user is able to add a product to cart successfully', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username, credentials.password)
    const productPage = new ProductPage(page)
    await productPage.selectProduct()
    await expect(page.locator('#cartur')).toBeVisible()
})