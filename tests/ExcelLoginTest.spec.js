import { getdata } from '../utils/excelreader'
import{test,expect} from '@playwright/test'

const credential=getdata()

test('Login With Excel Data', async ({page})=>{

    for(const data of credential){
        await page.goto('https://www.saucedemo.com')
        const username=page.locator('#user-name')
        await username.fill(data.username)
        const password=page.locator('#password')
        await password.fill(data.password)
        const loginbutton=page.locator('#login-button')    
        await loginbutton.click()   
    }
})
