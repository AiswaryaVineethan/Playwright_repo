import{test,expect} from '@playwright/test'
test('Dropdown in Playwright', async ({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const dropdownMenu1=page.locator('#dropdowm-menu-1')
    
    //Dropdown selection using index
    //await dropdownMenu1.selectOption({index:1})
    
    //Selection using value
    //await dropdownMenu1.selectOption({value:'python'})

    //Selection using visible text
    await dropdownMenu1.selectOption({label:'SQL'})
    
})

test('Handling Checkbox in Playwright', async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const checkbox1=page.locator("//input[@value='option-1']")
    //await checkbox1.click()

    await checkbox1.check()
    console.log(await checkbox1.isChecked())
    //await checkbox1.uncheck()

})

test('Handling Radiobutton in Playwright', async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const radiobutton1=page.locator("//input[@value='green']")
    await radiobutton1.click()
    
})