import{test,expect} from '@playwright/test'
test('Dynamic Visual Testing', async({page})=>{
    await page.goto('https://selenium.qabible.in')
    await page.waitForLoadState('networkidle')
    await page.locator('.carousel.slide').evaluate((element)=>{
        element.style.display='none'//hiding the element(located the dynamic element with class as carousel.slide)
    }
)
await expect(page).toHaveScreenshot('obsqura.png',{threshold:0.02,maxDiffPixels:1800})
})