import{test,expect} from '@playwright/test'
test('Frame Test in Playwright',async({page})=>{
    await page.goto('https://demoqa.com/frames')
    const sampleframe=page.frameLocator('#frame1')
    console.log(await sampleframe.locator('#sampleHeading').textContent())
})
