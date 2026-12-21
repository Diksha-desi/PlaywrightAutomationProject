import { expect } from '@playwright/test';

export class TransferFundsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Transfer Funds' });
        this.amount = page.locator('#amount');
        this.fromAccount = page.locator('#fromAccountId');
        this.toAccount = page.locator('#toAccountId');
        this.transferButton = page.getByRole('button', { name: 'Transfer' });
        this.successHeading = page.getByRole('heading', { name: 'Transfer Complete!' });
        this.resultMessage = page.locator('#showResult');
    }

    async open() {
        await this.page.goto('https://parabank.parasoft.com/parabank/transfer.htm');
        await expect(this.page).toHaveURL(/\/parabank\/transfer\.htm$/);
        await expect(this.page.getByRole('heading', { name: 'Error!' })).toHaveCount(0);
        await expect(this.heading).toBeVisible();
    }

    async transfer(amount = '1.00') {
        await expect(this.fromAccount.locator('option')).not.toHaveCount(0);
        await expect(this.toAccount.locator('option')).not.toHaveCount(0);

        await this.amount.fill(amount);
        await this.transferButton.click();
    }

    async verifyTransferComplete(amount = '1.00') {
        await expect(this.successHeading).toBeVisible();
        await expect(this.resultMessage).toContainText(
            `$${Number(amount).toFixed(2)}`
        );
    }
}
