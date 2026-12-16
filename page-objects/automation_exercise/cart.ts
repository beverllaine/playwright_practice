import {expect, Page, Locator} from '@playwright/test';

export class CartsPage{
    readonly page : Page;
    readonly cartIsEmptyText: Locator;
    readonly cartTable: Locator;
    //readonly row1: Locator;

    constructor(page : Page){
        this.page = page;
        this.cartIsEmptyText = page.locator("xpath=//*[@id='cart_items']//p");
        this.cartTable = page.locator("xpath=//*[@id='cart_info']//tr");
        //this.rowPrice= page.locator("xpath=((//*[@id='cart_info']//tr)[2]//td)[3]/p");
    }
    async verifyCartPage(){
        await expect(this.page).toHaveURL(/\/view_cart/);
        await expect(this.cartIsEmptyText).toBeVisible();
    }
    async verifyBothProductsInCart(index: string , price: string, quantity: string, total: string){
        await expect(this.page).toHaveURL(/\/view_cart/);
        await expect(this.cartTable).toHaveCount(3)
        await expect(this.page.locator(`xpath=((//*[@id='cart_info']//tr)[${index}]//td)[3]/p`)).toContainText(price);
        await expect(this.page.locator(`xpath=((//*[@id='cart_info']//tr)[${index}]//td)[4]//button`)).toContainText(quantity);
        await expect(this.page.locator(`xpath=((//*[@id='cart_info']//tr)[${index}]//td)[5]//p`)).toContainText(total);
    }
    async verifyProductQuantity(quantity: string) {
        await expect(this.page).toHaveURL(/\/view_cart/);
        const productRows = this.page.locator("#cart_info tr[id^='product-']");
        await expect(productRows).toHaveCount(1);
        await expect(productRows.first().locator('td').nth(3).locator('button')).toHaveText(quantity);
    }
}