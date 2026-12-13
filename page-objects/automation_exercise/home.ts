import {expect, Page, Locator} from '@playwright/test';

export class Home{
    readonly page : Page;
    readonly homeCarousel: Locator;


    constructor(page :Page){
        this.page= page;
        this.homeCarousel = page.locator('div[id="slider-carousel"]');
    }

    async visit(){
        await this.page.goto('http://automationexercise.com');
    }

    async verifyHomeCarousel(){
        await expect(this.page).toHaveTitle('Automation Exercise');
        await expect(this.homeCarousel).toBeVisible();
    }
}