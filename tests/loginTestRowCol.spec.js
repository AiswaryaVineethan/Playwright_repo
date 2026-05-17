import { getCellData } from '../utils/excelreader2'
import{test,expect} from '@playwright/test'

test('Login Using Excel Row and Column values', async({page})=>{
    const username=getCellData(2,1)
    const password=getCellData(2,2)
    await page.goto('https://www.saucedemo.com')
    const usernamefield=page.locator('#user-name')
    await usernamefield.fill(username)
    const passwordfield=page.locator('#password')
    await passwordfield.fill(password)
    const loginbutton=page.locator('#login-button')    
    await loginbutton.click()  
})