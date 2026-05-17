import{test,expect} from '@playwright/test'
test ('Locators', async ({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const messageBox=page.locator('#single-input-field')//id locator
    page.locator('.form-control')//class locator
    const button=page.locator("//button[@id='button-one']")
    await messageBox.type("Hello World")
    await messageBox.fill("Welcome")
    await button.click()
})

//Special locators in playwright
test.only('Special Locators in Playwright', async({page})=>{
    await page.goto("https://groceryapp.uniqassosiates.com/admin/login")
    const username=page.locator("//input[@name='username']")
    const password=page.locator("//input[@name='password']")
    const signInButton=page.locator("//button[@type='submit']")
    await username.fill("admin")
    await password.fill("admin")
    await signInButton.click()
    await page.goto("https://groceryapp.uniqassosiates.com/admin/list-admin")
    //await page.getByRole('button',{name:'Active'}).nth(2).click()//getByRole locator
    await page.getByText('Active').nth(4).click()//getByText locator
    await page.getByText('Active').first().click()// only for first element
    await page.getByText('Active').last().click()//only for last element
})