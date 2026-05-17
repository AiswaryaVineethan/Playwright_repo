import{test as base, expect} from '@playwright/test'
const test=base.extend({//create a new custom test by extending the base test
    validLogin:async({page},use)=>{//fixture name is validLogin, it will be used in the test file to call this fixture
        await page.goto('https://www.saucedemo.com/',{waitUntil:'load',timeout:30000})  
        await page.fill('#user-name', 'standard_user')
        await page.fill('#password', 'secret_sauce')
        await page.click('#login-button')
        await use(page)//use is a callback function that will be called after the fixture is executed, it will pass the page object to the test file
    }
})
export {test,expect}