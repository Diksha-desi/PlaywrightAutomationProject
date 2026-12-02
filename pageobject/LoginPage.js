export class LoginPage{
    constructor(page){
        this.page=page
        this.UserName= page.locator("//input[@name='username']")
        this.Password=page.locator("//input[@name='password']")
        this.loginButton=page.getByRole('button')
    }

        async logintoapplication(username, password){
                await this.UserName.fill(username)
                await this.Password.fill(password)
                await this.loginButton.click()
                	
                
        }
    }
