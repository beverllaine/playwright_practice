import { expect, Page, Locator } from "@playwright/test";

// Contains keywords and variable
export class CreateMobilePlan {
    readonly page : Page;
    readonly amaysimHeader : Locator;

    //Constructor allows me to access any variables within this class
    constructor(page: Page) {
        //below are variables i can reuse in any methood or assertions
        this.page= page;
        this.amaysimHeader = page.getByLabel('Amaysim', { exact: true });
    }
 

    async visit(){ 
        await this.page.goto("/");
        await expect(this.amaysimHeader).toBeVisible();
    }
}