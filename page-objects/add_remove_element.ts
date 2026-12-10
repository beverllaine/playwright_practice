import { expect, Page, Locator } from "@playwright/test";

export class AddRemoveElement{
    readonly page : Page;
    readonly theInternetHeader : Locator;
    readonly titleAddRemoveElements: Locator;
    readonly buttonAddElement: Locator;
    readonly buttonDelete: Locator;

    constructor(page :Page){
        this.page = page;
        this.theInternetHeader = page.getByRole('link', { name: 'The Internet: home' });
        this.titleAddRemoveElements = page.getByRole('heading', { name: 'Add/Remove Elements' });
        this.buttonAddElement = page.getByRole('button', { name: 'Add Element' });
        this.buttonDelete = page.getByRole('button', { name: 'Delete' });
    }

    async visit(){
        await this.page.goto('https://the-internet.herokuapp.com/add_remove_elements/');
    }

    async verifyPageAddRemoveElement(){
        await expect(this.theInternetHeader).toBeVisible();
        await expect(this.titleAddRemoveElements).toBeVisible();
        await expect(this.buttonAddElement).toBeVisible();
    }

    async clickAddButton(){
        await this.buttonAddElement.click();
    }

    async verifyDeleteButton(){
        await expect(this.buttonDelete).toBeVisible();
    }

    async clickDeleteButton(){
        await this.buttonDelete.click();
    }

    async verifyDeleteButtonDisappear(){
        await expect(this.buttonDelete).toBeHidden();
    }

    async verifyExistingComponentsAreVisible(){
        await this.verifyPageAddRemoveElement();
    }
}