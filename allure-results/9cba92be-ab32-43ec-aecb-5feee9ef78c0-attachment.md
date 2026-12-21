# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tcCombine.spec.js >> tc combine >> @smoke Transfer funds between accounts
- Location: tests\tcCombine.spec.js:104:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Transfer Funds' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Transfer Funds' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Transfer Funds' })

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
- heading "Error!" [level=1]
- paragraph: An internal error has occurred and has been logged.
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
  1  | import { expect } from '@playwright/test';
  2  | 
  3  | export class TransferFundsPage {
  4  |     constructor(page) {
  5  |         this.page = page;
  6  |         this.heading = page.getByRole('heading', { name: 'Transfer Funds' });
  7  |         this.amount = page.locator('#amount');
  8  |         this.fromAccount = page.locator('#fromAccountId');
  9  |         this.toAccount = page.locator('#toAccountId');
  10 |         this.transferButton = page.getByRole('button', { name: 'Transfer' });
  11 |         this.successHeading = page.getByRole('heading', { name: 'Transfer Complete!' });
  12 |         this.resultMessage = page.locator('#showResult');
  13 |     }
  14 | 
  15 |     async open() {
  16 |         await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
  17 |         await expect(this.page).toHaveURL(/\/parabank\/transfer\.htm$/);
> 18 |         await expect(this.heading).toBeVisible();
     |                                    ^ Error: expect(locator).toBeVisible() failed
  19 |     }
  20 | 
  21 |     async transfer(amount = '1.00') {
  22 |         await expect(this.fromAccount.locator('option')).not.toHaveCount(0);
  23 |         await expect(this.toAccount.locator('option')).not.toHaveCount(0);
  24 | 
  25 |         await this.amount.fill(amount);
  26 |         await this.transferButton.click();
  27 |     }
  28 | 
  29 |     async verifyTransferComplete(amount = '1.00') {
  30 |         await expect(this.successHeading).toBeVisible();
  31 |         await expect(this.resultMessage).toContainText(
  32 |             `$${Number(amount).toFixed(2)}`
  33 |         );
  34 |     }
  35 | }
  36 | 
```