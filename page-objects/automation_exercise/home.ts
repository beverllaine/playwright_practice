import { expect, Page, Locator } from '@playwright/test';

export class Home {
    readonly page: Page;
    readonly homeCarousel: Locator;
    readonly carouselTestCaseButton: Locator;
    readonly subscriptionFooter: Locator;
    readonly subscriptionEmail: Locator;
    readonly subscriptionArrow: Locator;
    readonly subscriptionSucessMessage: Locator;
    readonly firstProductViewLink: Locator;


    constructor(page: Page) {
        this.page = page;
        this.homeCarousel = page.locator('div[id="slider-carousel"]');
        this.carouselTestCaseButton = page.locator('button.btn.btn-success').first();
        this.subscriptionFooter = page.locator("//*[@id='footer']//h2");
        this.subscriptionEmail = page.locator("//*[@id='susbscribe_email']");
        this.subscriptionArrow = page.locator("//*[@id='susbscribe_email']/following-sibling::button");
        this.subscriptionSucessMessage = page.getByText('You have been successfully subscribed');
        this.firstProductViewLink = page.getByRole('link', { name: 'View Product' }).first();
    }

    async gotoAutomationExercisePage() {
        await this.page.goto('http://automationexercise.com');
    }

    async verifyHomeCarousel() {
        await expect(this.page).toHaveTitle('Automation Exercise');
        await expect(this.homeCarousel).toBeVisible();
        await expect(this.carouselTestCaseButton).toBeVisible();
    }
    async clickCarouselTestCaseButton() {
        await this.carouselTestCaseButton.click();
    }

    async clickFirstProductViewLink() {
        await this.firstProductViewLink.click();
    }

    async submitSubcription(email: string) {
        await this.subscriptionFooter.scrollIntoViewIfNeeded();
        await this.subscriptionEmail.fill(email);
        await this.subscriptionArrow.click();
    }
    async verifySuccessSubscription(){
        await expect(this.subscriptionSucessMessage).toBeVisible();
    }

}