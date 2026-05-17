import{test,expect} from '@playwright/test'
test('Alert in Playwright', async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async dialog =>{//created a listener
        expect(dialog.message()).toBe('I am a Javascript alert box!')//comparing alert box message
        await dialog.accept()

    })

    const clickmebutton=page.locator("//button[@class='btn btn-success']")
    await clickmebutton.click()
})