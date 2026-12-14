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
        this.navHome = page.getByRole('link', { name: /Home/i });
        //this.navProducts = page.getByRole('link', { name: /Products/i });
        this.navProducts  = page.locator('i.material-icons.card_travel');
        this.navCart = page.getByRole('link', { name: /Cart/i });
        this.navSignUpLogin = page.getByRole('link', { name: /Signup \/ Login/i });
        this.navTestCases = page.getByRole('link', { name: /Test Cases/i }).first();
        this.navApiTesting = page.getByRole('link', { name: /API Testing/i }).first();
        this.navVideoTutorials = page.getByRole('link', { name: /Video Tutorials/i });
        this.navContactUs = page.getByRole('link', { name: /Contact Us/i });

        this.logoutButton = page.getByRole('link', { name: /Logout/i })
        this.deleteAccountButton = page.getByRole('link', { name: /Delete Account/i });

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
}