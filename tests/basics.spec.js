import{test,expect} from '@playwright/test'//official test runner of playwright
test('Browser Context Playwright Test', async({browser})=>{
    //Browser Context Playwright Test - Testcase name
    // browser - fixture name
    const context = await browser.newContext()//to launch the browser
    const page = await context.newPage()//new tab will open
    await page.goto('https://selenium.qabible.in/')
})

//Shorter and easier way
test('Page Playwright Test', async({page})=>{
    await page.goto("https://selenium.qabible.in/")
    const title= await page.title() //to get the title of the page
    console.log("Page title is ", title)
    //Assertion 
    await expect(page).toHaveTitle("Obsqura Testing")

})

