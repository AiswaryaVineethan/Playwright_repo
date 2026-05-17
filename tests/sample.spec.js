import{test,expect} from '../utils/customtest'
test('Valid login test',async ({validLogin})=>{
    await expect(validLogin).toHaveURL('https://www.saucedemo.com/inventory.html')
})