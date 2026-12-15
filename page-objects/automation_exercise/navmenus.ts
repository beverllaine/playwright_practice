import { expect, Locator, Page } from "@playwright/test";

export class NavMenus {
    readonly page: Page;
    readonly navHome: Locator;
    readonly navProducts: Locator;
    readonly navCart: Locator;
    readonly navSignUpLogin: Locator;
    readonly navTestCases: Locator;
    readonly navApiTesting: Locator;
    readonly navVideoTutorials: Locator;
    readonly navContactUs: Locator;
    readonly logoutButton: Locator;
    readonly deleteAccountButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.navHome = page.locator("xpath=//*[contains(text(), 'Home')]");
        this.navProducts  = page.locator("xpath=//*[contains(text(), 'Products')]");
        this.navCart = page.locator("xpath=//*[contains(text(),'Cart')]").first();
        this.navSignUpLogin = page.locator("xpath=//*[contains(text(), 'Signup / Login')]");
        this.navTestCases = page.locator("xpath=//*[@class='carousel-inner']//button[contains(text(),'Test Cases')]").first();
        this.navApiTesting = page.locator("xpath=//*[contains(text(), 'API Testing')]").first();
        this.navVideoTutorials = page.locator("xpath=//*[contains(text(), 'Video Tutorials')]");
        this.navContactUs = page.locator("xpath=//*[contains(text(), 'Contact us')]");

        this.logoutButton = page.locator("xpath=//*[contains(text(), 'Logout')]");
        this.deleteAccountButton = page.locator("xpath=//*[contains(text(), 'Delete Account')]");

    }

    async verifyNavMenus() {
        const navList = [this.navHome, this.navProducts, this.navCart, this.navSignUpLogin, this.navTestCases, this.navApiTesting, this.navVideoTutorials, this.navContactUs];
        for (const index of navList) {
            await expect(index).toBeVisible();
        }
    }

    async clickNavSignUpLogin() {
        await this.navSignUpLogin.click();
    }

    async clickNavDelete() {
        await this.deleteAccountButton.click();
    }

    async clickNavContactUs() {
        await this.navContactUs.click();
    }
    async clickNavProducts(){
        await this.navProducts.click();
    }
    async clickNavCarts(){
        await this.navCart.click();
    }
}
