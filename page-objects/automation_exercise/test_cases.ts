import {expect, Page, Locator} from '@playwright/test';
import { ProductsPage } from './products';

export class TestCases{
    readonly page : Page;
    readonly testCasesTitle: Locator;


    constructor(page :Page){
        this.page = page;
        this.testCasesTitle = page.locator("h2.title.text-center");
    }

    async verifyTestCasesPage(){
        await expect(this.page).toHaveURL(/\/test_cases/);
        
        await expect(this.testCasesTitle).toBeVisible();
    }
}