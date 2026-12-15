import {expect, Page, Locator} from '@playwright/test';

export class CartsPage{
    readonly page : Page;
    readonly cartIsEmptyText: Locator;

    constructor(page : Page){
        this.page = page;
        this.cartIsEmptyText = page.locator("xpath=//*[@id='cart_items']//p");
    }
    async verifyCartPage(){
        await expect(this.page).toHaveURL(/\/view_cart/);
        await expect(this.cartIsEmptyText).toBeVisible();
    }
}