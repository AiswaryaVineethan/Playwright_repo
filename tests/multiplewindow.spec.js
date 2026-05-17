import{test,expect} from '@playwright/test'
test('Multiple Window Handling in Playwright', async({page,context})=>{
    await page.goto('https://demo.guru99.com/popup.php')
    const newpage=context.waitForEvent('page')
    const clickhere=page.locator("//a[text()='Click Here']")
    await clickhere.click()

    const newwindow=await newpage    
    await newwindow.waitForLoadState()

    const emailid=newwindow.locator("//input[@name='emailid']")
    await emailid.fill("sampleemail@gmail.com")
    
    const submitbutton=newwindow.locator("//input[@value='Submit']")
    await submitbutton.click()
})