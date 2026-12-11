import {expect, Page, Locator} from '@playwright/test';

export class Home{
    readonly page : Page;


    constructor(page :Page){
        this.page= page;
    }

    async visit(){
        await this.page.goto('http://automationexercise.com');
    }

    async verifyHomeHeader(){
        await expect(this.page).toHaveTitle('Automation Exercise');
    }
}