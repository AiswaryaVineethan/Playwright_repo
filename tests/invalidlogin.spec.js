import{test,expect} from '@playwright/test'
const dataset=require('../utils/parameterizedtest.json')
test.beforeEach(async({page})=>{
    await page.goto('https://www.saucedemo.com')
})
for(const data of dataset){
test(`Login Using Invalid Credentials ${data.username} ${data.password}`, async({page})=>{
    const username=page.locator("//input[@id='user-name']")
    await username.fill(data.username)
    const password=page.locator("//input[@id='password']")
    await password.fill(data.password)
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
    await expect(page.locator("//h3[@data-test='error']")).toContainText("password do not match")
    
})
}
