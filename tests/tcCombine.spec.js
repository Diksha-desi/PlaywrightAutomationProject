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
//import{test, expect} from '@playwright/test'
//import { expect } from '@playwright/test';
import {POManager} from '../pageobject/POManager'
// import testData from '../utils/data.json'
import { customtest as test,expect } from '../fixture/testfixture'
test.describe.serial('tc combine',()=>{
    test('@smokeregister test case', async({page, testdataForregistration})=>
    {
    const pomanager = new POManager(page)
    const homepage=pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerPage = pomanager.getRegistrationPage()
    await registerPage.registerUser(
        testdataForregistration.firstname,
        testdataForregistration.lastname,
        testdataForregistration.address,
        testdataForregistration.city,
        testdataForregistration.state,
        testdataForregistration.zipcode,
        testdataForregistration.phonenumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password,
        testdataForregistration.confirmpassword
    )
    //fname,lname,address,city,state,zipcode,phonenumber,ssn,username,password
    await registerPage.clickOnRegisterButton()
    await expect (page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})

test('@regressionLogin test case', async({page, testdataForregistration})=>
{
    const pomanager = new POManager(page)
    const homepage=pomanager.getHomePage()
    await homepage.goTo()
    const loginpage = pomanager.getLoginPage()
    await loginpage.logintoapplication(testdataForregistration.username, testdataForregistration.password)

})

test('Open Account Page', async({page, testdataForregistration}) =>
{
    const pomanager = new POManager(page)
    const homepage=pomanager.getHomePage()
    await homepage.goTo()
    const loginpage = pomanager.getLoginPage()
    await loginpage.logintoapplication(testdataForregistration.username, testdataForregistration.password)
    await expect (page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm')
    //const openaccount = new OpenAccount(page)
    const openaccount = pomanager.getOpenAccount()
    await openaccount.clickOpenAccount()
   // await openaccount. goTo()
    //  const opt = await this.page.locator('#type').all()
    //     for (let op of opt){
    //         console.log(await op.textContent())
    //     }
    //     console.log('numbers of element :',await page.locator('#type').count() )
    //     await expect (this.page.locator('#type')).toHaveCount(2)
    //     await page.locator('#type').selectOption("0")
})

test('@smoke Account overview displays account information', async ({
    page,
    testdataForregistration
}) =>
{
    const pomanager = new POManager(page)
    await pomanager.getHomePage().goTo()
    await pomanager
        .getLoginPage()
        .logintoapplication(
            testdataForregistration.username,
            testdataForregistration.password
        )

    const accountOverview = pomanager.getAccountOverviewPage()
    await accountOverview.verifyPageLoaded()

    const accountCount = await accountOverview.getAccountCount()
    expect(accountCount).toBeGreaterThan(0)

    await accountOverview.openFirstAccount()
    await expect(page).toHaveURL(/\/parabank\/activity\.htm/)
})

test('@smoke Transfer funds between accounts', async ({
    page,
    testdataForregistration
}) =>
{
    const pomanager = new POManager(page)
    await pomanager.getHomePage().goTo()
    await pomanager
        .getLoginPage()
        .logintoapplication(
            testdataForregistration.username,
            testdataForregistration.password
        )

    await expect(page).toHaveURL(/\/parabank\/overview\.htm$/)

    const transferFunds = pomanager.getTransferFundsPage()
    await transferFunds.open()
    await transferFunds.transfer('1.00')
    await transferFunds.verifyTransferComplete('1.00')
})
})