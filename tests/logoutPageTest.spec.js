import { test, expect } from '@playwright/test'
import credentials from '../utils/testdatacredentials.json' assert { type: 'json' }
import { LoginPage } from '../pages/loginPage'
import { LogoutPage } from '../pages/logoutPage'
test('Verify that user is able to logout successfully', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username, credentials.password)
    const logoutPage = new LogoutPage(page)
    await logoutPage.clickLogout()
    await expect(loginPage.loginLink).toBeVisible()
})