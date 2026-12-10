import { expect, Page, Locator } from "@playwright/test";

export class AdvancedIframes{
    readonly page: Page;
    readonly theInternetHeader: Locator;
    readonly titleAdvancedIframes: Locator;
    readonly buttonFramedSandbox: Locator;
    readonly inputFramedSandbox: Locator;
    readonly textboxShadowFrame: Locator;
    readonly buttonFramedSandboxMessageSent: Locator;
    readonly successTextMessageFromSandboxedButton: Locator;
    readonly textboxShadowFrameMessageSent: Locator;



    constructor(page :Page){
        this.page = page;
        this.theInternetHeader = page.getByRole('link', { name: 'The Internet: home' });
        this.titleAdvancedIframes = page.getByRole('heading', { name: 'Advanced Iframes' });
        this.buttonFramedSandbox = page.locator('#sandboxed-frame').contentFrame().getByRole('button', { name: 'Send a message to the page' });
        this.buttonFramedSandboxMessageSent = page.locator('#sandboxed-frame').contentFrame().getByRole('button', { name: 'Message sent' });
        this.inputFramedSandbox = page.locator('#srcdoc-frame').contentFrame().getByRole('textbox', { name: 'Type here' });
        this.textboxShadowFrame = page.locator('#shadow-frame').contentFrame().getByRole('button',{ name: 'Send a message to the page' });
        this.textboxShadowFrameMessageSent = page.locator('#shadow-frame').contentFrame().getByRole('button',{ name: 'Message sent' });
        this.successTextMessageFromSandboxedButton = page.getByText('Message from the sandboxed');
    }

    async visit(){
        await this.page.goto('https://the-internet.herokuapp.com/iframes_advanced');
    }

    async verifyPageContent(){
        await expect(this.theInternetHeader).toBeVisible();
        await expect(this.titleAdvancedIframes).toBeVisible();
        await expect(this.buttonFramedSandbox).toBeVisible();
        await expect(this.inputFramedSandbox).toBeVisible();
        await expect(this.textboxShadowFrame).toBeVisible();
    }

    async clickFrameSandbox(){
        await this.buttonFramedSandbox.click();
    }

    async verifyMessageSent(){
        await expect(this.buttonFramedSandboxMessageSent).toBeVisible();
        await expect(this.buttonFramedSandbox).toBeHidden();
        await expect(this.successTextMessageFromSandboxedButton).toBeVisible();
    }

    async inputText(){
        await this.inputFramedSandbox.fill('THIS IS TEXT INPUT TEST');
    }

    async clickFrameSandboxInTextbox(){
        await this.textboxShadowFrame.click();
    }

    async verifyButtonFrameSanboxInTextbox(){
        await expect(this.textboxShadowFrameMessageSent).toBeVisible();
        await expect(this.textboxShadowFrame).toBeHidden();
    }

    async resetInputText(){
        await this.inputFramedSandbox.clear();
    }
}