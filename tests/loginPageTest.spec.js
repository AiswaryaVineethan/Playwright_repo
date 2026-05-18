import { test, expect } from '@playwright/test'
import credentials from '../utils/testdatacredentials.json' assert { type: 'json' }
import { LoginPage } from '../pages/loginPage'

test('Verify that user is able to login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username, credentials.password)
    await expect(page.locator('#logout2')).toBeVisible()
})
test('Verify that user is not able to login with invalid username and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username1, credentials.password)
    await expect(page.locator('#nameofuser')).toBeHidden()
    await expect(loginPage.username).toBeVisible()
})
test('Verify that user is not able to login with valid username and invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username, credentials.password1)
    await expect(page.locator('#nameofuser')).toBeHidden()
    await expect(loginPage.username).toBeVisible()
})
test('Verify that user is not able to login with invalid username and invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickLogin(credentials.username1, credentials.password1)
    await expect(loginPage.username).toBeVisible()
})