import { expect, Page, Locator } from '@playwright/test';


export class LoginUser{
    readonly page : Page;

    readonly loginEmailField: Locator;
    readonly loginPasswordField: Locator;
    readonly loginButton: Locator;
    readonly loginAsText: Locator;
    readonly successAccountDeleted: Locator;
    readonly continuButton: Locator;
    readonly logoutButton: Locator;


    constructor(page : Page){
        this.page = page ;

        this.loginEmailField= page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
        this.loginPasswordField = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.loginAsText = page.getByText('Logged in as');
        
        this.continuButton = page.getByRole('link', { name: 'Continue' });
        this.successAccountDeleted = page.getByText('Account Deleted!');
        this.logoutButton=  page.getByRole('link', { name: /Logout/i })
    }

    async enterLoginCredentials( email: string, password: string){
        await this.loginEmailField.fill(email);
        await this.loginPasswordField.fill(password);
    }

    async clickLoginButton(){
        await this.loginButton.click();
    }

    async verifySuccessLogin(name:string){
        await expect(this.loginAsText).toContainText(name);
    }

    async verifySuccessAccountDeleted(){
        await expect(this.successAccountDeleted).toBeVisible();
    }

    async clickContinueButton(){
        await this.continuButton.click();
    }

    async clickLogoutButton(){
        await this.logoutButton.click();
    }
    async verifyErrorInLogin(){
        await expect(this.page.getByText('Your email or password is incorrect!')).toBeVisible();
    }
}