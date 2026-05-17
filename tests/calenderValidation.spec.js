//Calender validation in playwright usually means verifying that a date picker behaves correctly.
//selecting dates, showing correct values, disabling past or future dates etc...
import{test,expect} from '@playwright/test'
test('Calender Validation', async({page})=>{
    await page.goto('https://selenium.qabible.in/date-picker.php')
    const enterDateField=page.locator('#single-input-field')
    await enterDateField.click()
    const targetYear=1996
    await expect(page.locator('.datepicker-dropdown')).toBeVisible()//adding wait
    //selecting the targetyear in UI
    const datePickerSwitch=page.locator('.datepicker-switch:visible')
    await datePickerSwitch.click()//days changed to months
    await datePickerSwitch.click()//months changed to years
    let attempts=10
    while (attempts--){
    const decadeText=await datePickerSwitch.innerText()//To fetch present available decade in UI
    const startYear=parseInt(decadeText.split('-')[0].trim())//0 indexing mentioned to take first value//
    // trim used for removing any spaces and parseInt for converting string to number
    if(targetYear>=startYear&&targetYear<=startYear+9) break//comparing
    await page.locator('.prev:visible').click()
    }
    await page.locator('.year:visible').filter({hasText:'1996'}).click()
    await page.locator('.month:visible').filter({hasText:'Mar'}).click()
    await page.locator('.day:visible').filter({hasText:'20'}).click()
    await page.locator('#button-one').click()
})