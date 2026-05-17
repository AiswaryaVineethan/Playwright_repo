import { InventoryPage } from "./InventoryPage"
import {Page,Locator} from '@playwright/test'//importing type page & locator

export class LoginPageMain{
    page:Page
    username:Locator
    password:Locator
    loginbutton:Locator
    constructor(page:Page){
        this.page=page
        this.username=page.locator('#user-name')
        this.password=page.locator('#password')
        this.loginbutton=page.locator('#login-button')
    }
    
    async goto(){
        await this.page.goto('https://www.saucedemo.com')
        return this
    }

    async login(user:string,pass:string):Promise<InventoryPage>{
        await this.username.fill(user)
        await this.password.fill(pass)
        await this.loginbutton.click()
        return new InventoryPage(this.page)
    }
}