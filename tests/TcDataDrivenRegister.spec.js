/*import {test,expect} from '@playwright/test'
import {HomePage} from '../pageobject/HomePage'
import {RegistrationPage} from '../pageobject/RegistrationPage'

test('register', async({page})=>{
    const homepage =new HomePage(page)
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerpage = new RegistrationPage(page)
    await registerpage.registerUser('diksha','srivastava','Mytic F-604','Pune','Maharrastra','411057','8299609030','2345672','dikshasri','Ship@1884')
    //fname,lname,address,city,state,zipcode,phonenumber,ssn,username,password
    await registerpage.clickOnRegisterButton()
    await expect (page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
}
)*/
import{test, expect} from '@playwright/test'
import {POManager} from '../pageobject/POManager'
import testData from '../utils/data.json'


for (const data of testData){
test(`register${data.username}`, async({page})=>
{
    const pomanager = new POManager(page)
    const homepage=pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerPage = pomanager.getRegistrationPage()
    await registerPage.registerUser(
        data.firstname,
        data.lastname,
        data.address,
        data.city,
        data.state,
        data.zipcode,
        data.phonenumber,
        data.ssn,
        data.username,
        data.password,
        data.confirmpassword
    )
    //fname,lname,address,city,state,zipcode,phonenumber,ssn,username,password
    await registerPage.clickOnRegisterButton()
    await expect (page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})
}