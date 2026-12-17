# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tcAccountOverview.spec.js >> @smoke Account overview displays account information
- Location: tests\tcAccountOverview.spec.js:4:1

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - generic [ref=f3e2]:
    - generic [ref=f3e3]:
      - link:
        - /url: admin.htm
        - img [ref=f3e4] [cursor=pointer]
      - link "ParaBank":
        - /url: index.htm
        - img "ParaBank" [ref=f3e5] [cursor=pointer]
      - paragraph [ref=f3e6]: Experience the difference
    - generic [ref=f3e7]:
      - list [ref=f3e8]:
        - listitem [ref=f3e9]: Solutions
        - listitem [ref=f3e10]:
          - link "About Us" [ref=f3e11] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=f3e12]:
          - link "Services" [ref=f3e13] [cursor=pointer]:
            - /url: services.htm
        - listitem [ref=f3e14]:
          - link "Products" [ref=f3e15] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/products.jsp
        - listitem [ref=f3e16]:
          - link "Locations" [ref=f3e17] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - listitem [ref=f3e18]:
          - link "Admin Page" [ref=f3e19] [cursor=pointer]:
            - /url: admin.htm
      - list [ref=f3e20]:
        - listitem [ref=f3e21]:
          - link "home" [ref=f3e22] [cursor=pointer]:
            - /url: index.htm
        - listitem [ref=f3e23]:
          - link "about" [ref=f3e24] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=f3e25]:
          - link "contact" [ref=f3e26] [cursor=pointer]:
            - /url: contact.htm
    - generic [ref=f3e27]:
      - generic [ref=f3e28]:
        - paragraph [ref=f3e29]: Welcome Nguyễn Mạnh
        - heading "Account Services" [level=2] [ref=f3e30]
        - list [ref=f3e31]:
          - listitem [ref=f3e32]:
            - link "Open New Account" [ref=f3e33] [cursor=pointer]:
              - /url: openaccount.htm
          - listitem [ref=f3e34]:
            - link "Accounts Overview" [ref=f3e35] [cursor=pointer]:
              - /url: overview.htm
          - listitem [ref=f3e36]:
            - link "Transfer Funds" [ref=f3e37] [cursor=pointer]:
              - /url: transfer.htm
          - listitem [ref=f3e38]:
            - link "Bill Pay" [ref=f3e39] [cursor=pointer]:
              - /url: billpay.htm
          - listitem [ref=f3e40]:
            - link "Find Transactions" [ref=f3e41] [cursor=pointer]:
              - /url: findtrans.htm
          - listitem [ref=f3e42]:
            - link "Update Contact Info" [ref=f3e43] [cursor=pointer]:
              - /url: updateprofile.htm
          - listitem [ref=f3e44]:
            - link "Request Loan" [ref=f3e45] [cursor=pointer]:
              - /url: requestloan.htm
          - listitem [ref=f3e46]:
            - link "Log Out" [ref=f3e47] [cursor=pointer]:
              - /url: logout.htm
      - generic [ref=f3e50]:
        - heading "Accounts Overview" [level=1] [ref=f3e51]
        - table [ref=f3e52]:
          - rowgroup [ref=f3e53]:
            - row [ref=f3e54]:
              - columnheader "Account" [ref=f3e55]
              - columnheader "Balance*" [ref=f3e56]
              - columnheader "Available Amount" [ref=f3e57]
          - rowgroup [ref=f3e58]:
            - row [ref=f3e59]:
              - cell [ref=f3e60]:
                - link "142437" [ref=f3e61] [cursor=pointer]:
                  - /url: activity.htm?id=142437
              - cell "$220.50" [ref=f3e62]
              - cell "$220.50" [ref=f3e63]
            - row [ref=f3e64]:
              - cell [ref=f3e65]:
                - link "142659" [ref=f3e66] [cursor=pointer]:
                  - /url: activity.htm?id=142659
              - cell "$115.00" [ref=f3e67]
              - cell "$115.00" [ref=f3e68]
            - row [ref=f3e69]:
              - cell [ref=f3e70]:
                - link "142770" [ref=f3e71] [cursor=pointer]:
                  - /url: activity.htm?id=142770
              - cell "$90.00" [ref=f3e72]
              - cell "$90.00" [ref=f3e73]
            - row [ref=f3e74]:
              - cell [ref=f3e75]:
                - link "142881" [ref=f3e76] [cursor=pointer]:
                  - /url: activity.htm?id=142881
              - cell "$90.00" [ref=f3e77]
              - cell "$90.00" [ref=f3e78]
            - row [ref=f3e79]:
              - cell "Total" [ref=f3e80]
              - cell "$515.50" [ref=f3e81]
              - cell [ref=f3e82]
          - rowgroup [ref=f3e83]:
            - row [ref=f3e84]:
              - cell "*Balance includes deposits that may be subject to holds" [ref=f3e85]
  - generic [ref=f3e87]:
    - list [ref=f3e88]:
      - listitem [ref=f3e89]:
        - link "Home" [ref=f3e90] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=f3e91]:
        - link "About Us" [ref=f3e92] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=f3e93]:
        - link "Services" [ref=f3e94] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=f3e95]:
        - link "Products" [ref=f3e96] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=f3e97]:
        - link "Locations" [ref=f3e98] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=f3e99]:
        - link "Site Map" [ref=f3e100] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=f3e101]:
        - link "Contact Us" [ref=f3e102] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=f3e103]: © Parasoft. All rights reserved.
    - list [ref=f3e104]:
      - listitem [ref=f3e105]: "Visit us at:"
      - listitem [ref=f3e106]:
        - link "www.parasoft.com" [ref=f3e107] [cursor=pointer]:
          - /url: http://www.parasoft.com/
```

# Test source

```ts
  1  | import { customtest as test, expect } from '../fixture/testfixture';
  2  | import { POManager } from '../pageobject/POManager';
  3  | 
  4  | test('@smoke Account overview displays account information', async ({
  5  |     page,
  6  |     testdataForregistration
  7  | }) => {
  8  |     const poManager = new POManager(page);
  9  | 
  10 |     await poManager.getHomePage().goTo();
  11 |     await poManager
  12 |         .getLoginPage()
  13 |         .logintoapplication(
  14 |             testdataForregistration.username,
  15 |             testdataForregistration.password
  16 |         );
  17 | 
  18 |     const accountOverview = poManager.getAccountOverviewPage();
  19 |     await accountOverview.verifyPageLoaded();
  20 | 
  21 |     const accountCount = await accountOverview.getAccountCount();
> 22 |     expect(accountCount).toBeGreaterThan(0);
     |                          ^ Error: expect(received).toBeGreaterThan(expected)
  23 | 
  24 |     await accountOverview.openFirstAccount();
  25 |     await expect(page).toHaveURL(/\/parabank\/activity\.htm/);
  26 | });
  27 | 
```