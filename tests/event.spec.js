import{test,expect} from '@playwright/test'
test('MouseHover in Playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/')
    const otherMenu=page.locator('#others')
    otherMenu.hover()
})