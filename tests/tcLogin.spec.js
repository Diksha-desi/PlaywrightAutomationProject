
import {POManager} from '../pageobject/POManager'
import { customtest as test,expect } from '../fixture/testfixture'


test('Login test case', async({page, testdataForregistration})=>
{
    const pomanager = new POManager(page)
    const homepage=pomanager.getHomePage()
    await homepage.goTo()
    const loginpage = pomanager.getLoginPage()
    await loginpage.logintoapplication(testdataForregistration.username, testdataForregistration.password)

})
