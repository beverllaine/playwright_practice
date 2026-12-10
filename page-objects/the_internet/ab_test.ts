import { expect,Page, Locator } from "@playwright/test";

export class ABTest{
    readonly page : Page;
    readonly theInternetHeader: Locator;
    readonly abTestVariationTitle: Locator;
    readonly abTestVariationDescription: Locator;

    constructor(page : Page){
        this.page = page;
        this.theInternetHeader = page.getByRole('link', { name: 'The Internet: home' });
        this.abTestVariationTitle = page.getByRole('heading', { name: 'A/B Test Variation' });
        this.abTestVariationDescription = page.getByText('Also known as split testing.')

    }

    async visit (){
        await this.page.goto('https://the-internet.herokuapp.com/abtest');
    }
    
    async verifyPageContent(){
        await expect(this.theInternetHeader).toBeVisible();
        await expect(this.abTestVariationTitle).toBeVisible();
        await expect(this.abTestVariationDescription).toBeVisible();

    }
}