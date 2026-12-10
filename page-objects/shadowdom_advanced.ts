import { expect, Page, Locator } from "@playwright/test";

export class ShadowdomAdvanced{
    readonly page : Page;
    readonly theInternetHeader: Locator;
    readonly titleHeader: Locator;
    readonly nestedShadowRoots: Locator;
    readonly nestedShadowRootsButton: Locator;
    readonly successTextInShadowRoot: Locator;
    //readonly closedInput: Locator;
    readonly textboxSlots: Locator;
    readonly formCustomElement: Locator;
    readonly starButton; Locator;
    readonly starButtonSubmit; Locator;
    readonly successTextInStarButton: Locator;
    

    constructor( page : Page){
        this.page = page;
        this.theInternetHeader = page.getByRole('link', { name: 'The Internet: home' });
        this.titleHeader = page.getByRole('heading', { name: 'Advanced Shadow DOM' });
        this.nestedShadowRoots = page.getByText('Outer shadow rootInner shadow');
        this.nestedShadowRootsButton = page.getByRole('button', { name: 'Click me' });
        this.successTextInShadowRoot = page.getByText('You clicked the button in the');
        //this.closedInput = page.locator('#closed-input');
        this.textboxSlots = page.getByText('Default titleDefault');
        this.formCustomElement = page.getByRole('textbox', { name: 'Name' });
        this.starButton = page.getByRole('button', { name: '1 star' });
        this.starButtonSubmit = page.getByRole('button', { name: 'Submit' });
        this.successTextInStarButton = page.getByText('Submitted name: , rating:');
    }

    //Hindi pa din naging Open ang Closed Shadow Roots
    async forceOpenShadowRoots(){
        await this.page.addInitScript(() =>{
            const origAttachShadow = Element.prototype.shadowRoot;
            Element.prototype.shadowRoot = function (init){
                return origAttachShadow.call(this, { ...init, mode: 'open' });
            }
        })
    }

    async visit(){
        await this.forceOpenShadowRoots(); //Hindi pa din naging Open ang Closed Shadow Roots
        await this.page.goto('https://the-internet.herokuapp.com/shadowdom_advanced');
    }

    async verifyPageContent(){
        await expect(this.titleHeader).toBeVisible();
        await expect(this.nestedShadowRootsButton).toBeVisible();
        //await expect(this.closedInput).toBeVisible();
        await expect(this.textboxSlots).toBeVisible();
        await expect(this.formCustomElement).toBeVisible();
        await expect(this.starButton).toBeVisible();
        await expect(this.starButtonSubmit).toBeVisible();

    }

    async clickNestedShadowdomButton(){
        await this.nestedShadowRootsButton.click();
    }

    async verifySuccessTextInNestedShadowRoots(){
        await expect(this.successTextInShadowRoot).toBeVisible();
    }

    async clickStarButton(){
        await this.starButton.click()
        await this.starButtonSubmit.click();
    }

    async verifySuccessTextInStarButton(){
        await expect(this.successTextInStarButton).toBeVisible()
    }

}