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
Received: "https://parabank.parasoft.com/parabank/overview.htm"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html>…</html>
       - unexpected value "https://parabank.parasoft.com/parabank/overview.htm"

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
- paragraph: Welcome John Smith
- heading "Account Services" [level=2]
- list:
  - listitem:
    - link "Open New Account":
      - /url: openaccount.htm
  - listitem:
    - link "Accounts Overview":
      - /url: overview.htm
  - listitem:
    - link "Transfer Funds":
      - /url: transfer.htm
  - listitem:
    - link "Bill Pay":
      - /url: billpay.htm
  - listitem:
    - link "Find Transactions":
      - /url: findtrans.htm
  - listitem:
    - link "Update Contact Info":
      - /url: updateprofile.htm
  - listitem:
    - link "Request Loan":
      - /url: requestloan.htm
  - listitem:
    - link "Log Out":
      - /url: logout.htm
- heading "Accounts Overview" [level=1]
- table:
  - rowgroup:
    - row "Account Balance* Available Amount":
      - columnheader "Account"
      - columnheader "Balance*"
      - columnheader "Available Amount"
  - rowgroup:
    - row "12345 -$1185.00 $0.00":
      - cell "12345":
        - link "12345":
          - /url: activity.htm?id=12345
      - cell "-$1185.00"
      - cell "$0.00"
    - row "12456 -$201.53 $0.00":
      - cell "12456":
        - link "12456":
          - /url: activity.htm?id=12456
      - cell "-$201.53"
      - cell "$0.00"
    - row "12567 $90.01 $90.01":
      - cell "12567":
        - link "12567":
          - /url: activity.htm?id=12567
      - cell "$90.01"
      - cell "$90.01"
    - row "12678 -$100.00 $0.00":
      - cell "12678":
        - link "12678":
          - /url: activity.htm?id=12678
      - cell "-$100.00"
      - cell "$0.00"
    - row "12789 $100.00 $100.00":
      - cell "12789":
        - link "12789":
          - /url: activity.htm?id=12789
      - cell "$100.00"
      - cell "$100.00"
    - row "12900 -$4975.00 $0.00":
      - cell "12900":
        - link "12900":
          - /url: activity.htm?id=12900
      - cell "-$4975.00"
      - cell "$0.00"
    - row "13011 $100.00 $100.00":
      - cell "13011":
        - link "13011":
          - /url: activity.htm?id=13011
      - cell "$100.00"
      - cell "$100.00"
    - row "13122 $1100.00 $1100.00":
      - cell "13122":
        - link "13122":
          - /url: activity.htm?id=13122
      - cell "$1100.00"
      - cell "$1100.00"
    - row "13233 $100.00 $100.00":
      - cell "13233":
        - link "13233":
          - /url: activity.htm?id=13233
      - cell "$100.00"
      - cell "$100.00"
    - row "13344 $1231.10 $1231.10":
      - cell "13344":
        - link "13344":
          - /url: activity.htm?id=13344
      - cell "$1231.10"
      - cell "$1231.10"
    - row "16785 $90.00 $90.00":
      - cell "16785":
        - link "16785":
          - /url: activity.htm?id=16785
      - cell "$90.00"
      - cell "$90.00"
    - row "16896 $90.00 $90.00":
      - cell "16896":
        - link "16896":
          - /url: activity.htm?id=16896
      - cell "$90.00"
      - cell "$90.00"
    - row "17007 $90.00 $90.00":
      - cell "17007":
        - link "17007":
          - /url: activity.htm?id=17007
      - cell "$90.00"
      - cell "$90.00"
    - row "17118 $90.00 $90.00":
      - cell "17118":
        - link "17118":
          - /url: activity.htm?id=17118
      - cell "$90.00"
      - cell "$90.00"
    - row "17229 $90.00 $90.00":
      - cell "17229":
        - link "17229":
          - /url: activity.htm?id=17229
      - cell "$90.00"
      - cell "$90.00"
    - row "17340 $90.00 $90.00":
      - cell "17340":
        - link "17340":
          - /url: activity.htm?id=17340
      - cell "$90.00"
      - cell "$90.00"
    - row "17673 $0.99 $0.99":
      - cell "17673":
        - link "17673":
          - /url: activity.htm?id=17673
      - cell "$0.99"
      - cell "$0.99"
    - row "17784 $10.01 $10.01":
      - cell "17784":
        - link "17784":
          - /url: activity.htm?id=17784
      - cell "$10.01"
      - cell "$10.01"
    - row "17895 $9.99 $9.99":
      - cell "17895":
        - link "17895":
          - /url: activity.htm?id=17895
      - cell "$9.99"
      - cell "$9.99"
    - row "18006 $10.01 $10.01":
      - cell "18006":
        - link "18006":
          - /url: activity.htm?id=18006
      - cell "$10.01"
      - cell "$10.01"
    - row "18117 $999.99 $999.99":
      - cell "18117":
        - link "18117":
          - /url: activity.htm?id=18117
      - cell "$999.99"
      - cell "$999.99"
    - row "18339 $90.00 $90.00":
      - cell "18339":
        - link "18339":
          - /url: activity.htm?id=18339
      - cell "$90.00"
      - cell "$90.00"
    - row "18450 $90.00 $90.00":
      - cell "18450":
        - link "18450":
          - /url: activity.htm?id=18450
      - cell "$90.00"
      - cell "$90.00"
    - row "18561 $90.00 $90.00":
      - cell "18561":
        - link "18561":
          - /url: activity.htm?id=18561
      - cell "$90.00"
      - cell "$90.00"
    - row "18672 $90.00 $90.00":
      - cell "18672":
        - link "18672":
          - /url: activity.htm?id=18672
      - cell "$90.00"
      - cell "$90.00"
    - row "18783 $90.00 $90.00":
      - cell "18783":
        - link "18783":
          - /url: activity.htm?id=18783
      - cell "$90.00"
      - cell "$90.00"
    - row "18894 $90.00 $90.00":
      - cell "18894":
        - link "18894":
          - /url: activity.htm?id=18894
      - cell "$90.00"
      - cell "$90.00"
    - row "19227 $50.99 $50.99":
      - cell "19227":
        - link "19227":
          - /url: activity.htm?id=19227
      - cell "$50.99"
      - cell "$50.99"
    - row "19338 $10.01 $10.01":
      - cell "19338":
        - link "19338":
          - /url: activity.htm?id=19338
      - cell "$10.01"
      - cell "$10.01"
    - row "19671 $10.01 $10.01":
      - cell "19671":
        - link "19671":
          - /url: activity.htm?id=19671
      - cell "$10.01"
      - cell "$10.01"
    - row "19782 $999.99 $999.99":
      - cell "19782":
        - link "19782":
          - /url: activity.htm?id=19782
      - cell "$999.99"
      - cell "$999.99"
    - row "20670 $90.00 $90.00":
      - cell "20670":
        - link "20670":
          - /url: activity.htm?id=20670
      - cell "$90.00"
      - cell "$90.00"
    - row "20781 $90.00 $90.00":
      - cell "20781":
        - link "20781":
          - /url: activity.htm?id=20781
      - cell "$90.00"
      - cell "$90.00"
    - row "20892 $90.00 $90.00":
      - cell "20892":
        - link "20892":
          - /url: activity.htm?id=20892
      - cell "$90.00"
      - cell "$90.00"
    - row "21114 $90.00 $90.00":
      - cell "21114":
        - link "21114":
          - /url: activity.htm?id=21114
      - cell "$90.00"
      - cell "$90.00"
    - row "21669 $90.00 $90.00":
      - cell "21669":
        - link "21669":
          - /url: activity.htm?id=21669
      - cell "$90.00"
      - cell "$90.00"
    - row "21780 $100.00 $100.00":
      - cell "21780":
        - link "21780":
          - /url: activity.htm?id=21780
      - cell "$100.00"
      - cell "$100.00"
    - row "21891 $90.00 $90.00":
      - cell "21891":
        - link "21891":
          - /url: activity.htm?id=21891
      - cell "$90.00"
      - cell "$90.00"
    - row "24222 $100.00 $100.00":
      - cell "24222":
        - link "24222":
          - /url: activity.htm?id=24222
      - cell "$100.00"
      - cell "$100.00"
    - row "25998 $90.00 $90.00":
      - cell "25998":
        - link "25998":
          - /url: activity.htm?id=25998
      - cell "$90.00"
      - cell "$90.00"
    - row "26220 $100.00 $100.00":
      - cell "26220":
        - link "26220":
          - /url: activity.htm?id=26220
      - cell "$100.00"
      - cell "$100.00"
    - row "28662 $100.00 $100.00":
      - cell "28662":
        - link "28662":
          - /url: activity.htm?id=28662
      - cell "$100.00"
      - cell "$100.00"
    - row "54081 $90.00 $90.00":
      - cell "54081":
        - link "54081":
          - /url: activity.htm?id=54081
      - cell "$90.00"
      - cell "$90.00"
    - row "54321 $971.14 $971.14":
      - cell "54321":
        - link "54321":
          - /url: activity.htm?id=54321
      - cell "$971.14"
      - cell "$971.14"
    - row "55080 $90.00 $90.00":
      - cell "55080":
        - link "55080":
          - /url: activity.htm?id=55080
      - cell "$90.00"
      - cell "$90.00"
    - row "56967 $90.00 $90.00":
      - cell "56967":
        - link "56967":
          - /url: activity.htm?id=56967
      - cell "$90.00"
      - cell "$90.00"
    - row "57078 $90.00 $90.00":
      - cell "57078":
        - link "57078":
          - /url: activity.htm?id=57078
      - cell "$90.00"
      - cell "$90.00"
    - row "57411 $90.00 $90.00":
      - cell "57411":
        - link "57411":
          - /url: activity.htm?id=57411
      - cell "$90.00"
      - cell "$90.00"
    - row "57522 $90.00 $90.00":
      - cell "57522":
        - link "57522":
          - /url: activity.htm?id=57522
      - cell "$90.00"
      - cell "$90.00"
    - row "57633 $90.00 $90.00":
      - cell "57633":
        - link "57633":
          - /url: activity.htm?id=57633
      - cell "$90.00"
      - cell "$90.00"
    - row "59076 $90.00 $90.00":
      - cell "59076":
        - link "59076":
          - /url: activity.htm?id=59076
      - cell "$90.00"
      - cell "$90.00"
    - row "59742 $90.00 $90.00":
      - cell "59742":
        - link "59742":
          - /url: activity.htm?id=59742
      - cell "$90.00"
      - cell "$90.00"
    - row "60519 $90.00 $90.00":
      - cell "60519":
        - link "60519":
          - /url: activity.htm?id=60519
      - cell "$90.00"
      - cell "$90.00"
    - row "63960 $90.00 $90.00":
      - cell "63960":
        - link "63960":
          - /url: activity.htm?id=63960
      - cell "$90.00"
      - cell "$90.00"
    - row "Total $2432.71":
      - cell "Total"
      - cell "$2432.71"
      - cell
  - rowgroup:
    - row "*Balance includes deposits that may be subject to holds":
      - cell "*Balance includes deposits that may be subject to holds"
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
  66 |     //const openaccount = new OpenAccount(page)
  67 |     const openaccount = pomanager.getOpenAccount()
  68 |     await openaccount. goTo()
  69 | })
  70 | })
```