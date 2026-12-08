import { expect } from '@playwright/test';
export class OpenAccount
{
    constructor(page){
        this.page =page
        this.openAccountLink= page.locator("//a[normalize-space()='Open New Account']")
    }
    // async goTo(){
    //     await this.page.goTo('https://parabank.parasoft.com/parabank/openaccount.htm')
       

    //     // await page.selectOption('#dropdown', '0');
    //     // await page.waitForTimeout(2000)
    // }
    async clickOpenAccount(){
       await this.openAccountLink.click()
        const opt = await this.page.locator('#type').all()
        for (let op of opt){
            console.log(await op.textContent())
        }
        console.log('numbers of element :',await this.page.locator('#type option').count() )
        //await expect (page.locator('#type')).toHaveCount(2)
         await expect(this.page.locator('#type option')).toHaveCount(2)
        await this.page.locator('#type').selectOption("0")
    }
   
}