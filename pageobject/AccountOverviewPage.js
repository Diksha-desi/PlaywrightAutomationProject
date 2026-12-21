import { expect } from '@playwright/test';

export class AccountOverviewPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Accounts Overview' });
        this.accountsTable = page.getByRole('table');
        this.accountLinks = this.accountsTable
            .getByRole('link')
            .filter({ hasText: /^\d+$/ });
        this.totalBalance = this.accountsTable
            .getByRole('row')
            .filter({ hasText: /^Total/ })
            .getByRole('cell')
            .nth(1);
    }

    async verifyPageLoaded() {
        await expect(this.page).toHaveURL(/\/parabank\/overview\.htm$/);
        await expect(this.heading).toBeVisible();
        await expect(this.accountsTable).toBeVisible();
    }

    async getAccountCount() {
        await expect(this.accountLinks.first()).toBeVisible();
        return await this.accountLinks.count();
    }

    async openFirstAccount() {
        const count = await this.getAccountCount();
        expect(count).toBeGreaterThan(0);
        await this.accountLinks.first().click();
    }
}
