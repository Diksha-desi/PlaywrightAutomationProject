# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tcCombine.spec.js >> tc combine >> Open Account Page
- Location: tests\tcCombine.spec.js:58:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://parabank.parasoft.com/parabank/register.htm"
Received: "https://parabank.parasoft.com/parabank/login.htm;jsessionid=26772D8ED745706BD4E3A045A1F0C5BB"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html>…</html>
       - unexpected value "https://parabank.parasoft.com/parabank/login.htm;jsessionid=26772D8ED745706BD4E3A045A1F0C5BB"

```

```yaml
- link:
  - /url: admin.htm
  - img
- link "ParaBank":
  - /url: index.htm
  - img "ParaBank"
- paragraph: Experience the difference
- list:
  - listitem: Solutions
  - listitem:
    - link "About Us":
      - /url: about.htm
  - listitem:
    - link "Services":
      - /url: services.htm
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
  - listitem:
    - link "Admin Page":
      - /url: admin.htm
- list:
  - listitem:
    - link "home":
      - /url: index.htm
  - listitem:
    - link "about":
      - /url: about.htm
  - listitem:
    - link "contact":
      - /url: contact.htm
- heading "Customer Login" [level=2]
- paragraph: Username
- textbox
- paragraph: Password
- textbox
- button "Log In"
- paragraph:
  - link "Forgot login info?":
    - /url: lookup.htm
- paragraph:
  - link "Register":
    - /url: register.htm
- heading "Error!" [level=1]
- paragraph: The username and password could not be verified.
- list:
  - listitem:
    - link "Home":
      - /url: index.htm
    - text: "|"
  - listitem:
    - link "About Us":
      - /url: about.htm
    - text: "|"
  - listitem:
    - link "Services":
      - /url: services.htm
    - text: "|"
  - listitem:
    - link "Products":
      - /url: http://www.parasoft.com/jsp/products.jsp
    - text: "|"
  - listitem:
    - link "Locations":
      - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
    - text: "|"
  - listitem:
    - link "Site Map":
      - /url: sitemap.htm
    - text: "|"
  - listitem:
    - link "Contact Us":
      - /url: contact.htm
- paragraph: © Parasoft. All rights reserved.
- list:
  - listitem: "Visit us at:"
  - listitem:
    - link "www.parasoft.com":
      - /url: http://www.parasoft.com/
```

# Test source

```ts
  1  | /*import {test,expect} from '@playwright/test'
  2  | import {HomePage} from '../pageobject/HomePage'
  3  | import {RegistrationPage} from '../pageobject/RegistrationPage'
  4  | 
  5  | test('register', async({page})=>{
  6  |     const homepage =new HomePage(page)
  7  |     await homepage.goTo()
  8  |     await homepage.clickOnRegisterLink()
  9  | 
  10 |     const registerpage = new RegistrationPage(page)
  11 |     await registerpage.registerUser('diksha','srivastava','Mytic F-604','Pune','Maharrastra','411057','8299609030','2345672','dikshasri','Ship@1884')
  12 |     //fname,lname,address,city,state,zipcode,phonenumber,ssn,username,password
  13 |     await registerpage.clickOnRegisterButton()
  14 |     await expect (page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
  15 | }
  16 | )*/
  17 | //import{test, expect} from '@playwright/test'
  18 | import {POManager} from '../pageobject/POManager'
  19 | // import testData from '../utils/data.json'
  20 | import { customtest as test,expect } from '../fixture/testfixture'
  21 | test.describe.serial('tc combine',()=>{
  22 |     test('@smokeregister test case', async({page, testdataForregistration})=>
  23 |     {
  24 |     const pomanager = new POManager(page)
  25 |     const homepage=pomanager.getHomePage()
  26 |     await homepage.goTo()
  27 |     await homepage.clickOnRegisterLink()
  28 | 
  29 |     const registerPage = pomanager.getRegistrationPage()
  30 |     await registerPage.registerUser(
  31 |         testdataForregistration.firstname,
  32 |         testdataForregistration.lastname,
  33 |         testdataForregistration.address,
  34 |         testdataForregistration.city,
  35 |         testdataForregistration.state,
  36 |         testdataForregistration.zipcode,
  37 |         testdataForregistration.phonenumber,
  38 |         testdataForregistration.ssn,
  39 |         testdataForregistration.username,
  40 |         testdataForregistration.password,
  41 |         testdataForregistration.confirmpassword
  42 |     )
  43 |     //fname,lname,address,city,state,zipcode,phonenumber,ssn,username,password
  44 |     await registerPage.clickOnRegisterButton()
  45 |     await expect (page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
  46 | })
  47 | 
  48 | test('@regressionLogin test case', async({page, testdataForregistration})=>
  49 | {
  50 |     const pomanager = new POManager(page)
  51 |     const homepage=pomanager.getHomePage()
  52 |     await homepage.goTo()
  53 |     const loginpage = pomanager.getLoginPage()
  54 |     await loginpage.logintoapplication(testdataForregistration.username, testdataForregistration.password)
  55 | 
  56 | })
  57 | 
  58 | test('Open Account Page', async({page, testdataForregistration}) =>
  59 | {
  60 |     const pomanager = new POManager(page)
  61 |     const homepage=pomanager.getHomePage()
  62 |     await homepage.goTo()
  63 |     const loginpage = pomanager.getLoginPage()
  64 |     await loginpage.logintoapplication(testdataForregistration.username, testdataForregistration.password)
> 65 |     await expect (page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
     |                         ^ Error: expect(page).toHaveURL(expected) failed
  66 |     const openaccount = new OpenAccount(page)
  67 |     await openaccount. goTo()
  68 | })
  69 | })
```