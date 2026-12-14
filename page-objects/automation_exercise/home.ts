import {expect, Page, Locator} from '@playwright/test';

export class Home{
    readonly page : Page;
    readonly homeCarousel: Locator;
    readonly carouselTestCaseButton: Locator;


    constructor(page :Page){
        this.page= page;
        this.homeCarousel = page.locator('div[id="slider-carousel"]');
        this.carouselTestCaseButton = page.locator('button.btn.btn-success').first();
    }

    async gotoAutomationExercisePage(){
        await this.page.goto('http://automationexercise.com');
    }

    async verifyHomeCarousel(){
        await expect(this.page).toHaveTitle('Automation Exercise');
        await expect(this.homeCarousel).toBeVisible();
        await expect(this.carouselTestCaseButton).toBeVisible();
    }
    async clickCarouselTestCaseButton(){
        await this.carouselTestCaseButton.click();
    }
}