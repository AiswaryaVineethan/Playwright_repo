import { test, expect } from '@playwright/test'
import credentials from '../utils/testdatacredentials.json' assert { type: 'json' }
import { SignUpPage } from '../pages/SignUpPage'

test('Verify that user is able to sign up successfully', async ({ page }) => {
    const signUpPage = new SignUpPage(page)
    await signUpPage.goto()
    const [dialog] = await Promise.all([
        page.waitForEvent('dialog', { timeout: 5000 }),
        signUpPage.clickSignUp(credentials.username, credentials.password)
    ])
    expect(dialog.message()).toBeTruthy()
    await dialog.accept()
})

test('Verify that user is  able to close the sign up page', async ({ page }) => {
    const signUpPage = new SignUpPage(page)
    await signUpPage.goto()
    await signUpPage.closeSignUp(credentials.username, credentials.password)
})