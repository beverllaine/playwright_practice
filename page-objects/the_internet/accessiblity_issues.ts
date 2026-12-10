import {expect, Page, Locator} from '@playwright/test';

export class AccessibilityIssues{
    readonly page: Page;
    readonly theInternetHeader: Locator;
    readonly titleAccessibilityIssue: Locator;
    readonly subtext: Locator;
    readonly hypertext: Locator;
    readonly subtextChange: Locator;

    constructor( page : Page){
        this.page = page ;
        this.theInternetHeader = page.getByRole('link', { name: 'The Internet: home' });
        this.titleAccessibilityIssue= page.getByRole('heading', { name: 'Accessibility Issues' });
        this.subtext = page.getByText('This page has accessibility');
        this.hypertext = page.getByRole('link', { name: 'Show the fixed page' });
        this.subtextChange = page.getByText('All issues on this page are');

    }

    async visit(){
        await this.page.goto('https://the-internet.herokuapp.com/accessibility_issues');
    }

    async verifyPageContent(){
        await expect(this.theInternetHeader).toBeVisible();
        await expect(this.titleAccessibilityIssue).toBeVisible();
        await expect(this.subtext).toBeVisible();
        await expect(this.hypertext).toBeVisible();
    }

    async clickShowTheFixPage(){
        await this.hypertext.click();
    }

    async verifySubtextChanges(){
        await expect(this.subtextChange).toBeVisible();
        await expect(this.subtext).toBeHidden();
    }
}