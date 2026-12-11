import {expect, Page, Locator} from '@playwright/test';

export class RegisterUser{
    readonly page : Page;
    readonly navHome: Locator;
    readonly navProducts: Locator;
    readonly navCart: Locator;
    readonly navSignUpLogin: Locator;
    readonly navTestCases: Locator;
    readonly navApiTesting: Locator;
    readonly navVideoTutorials: Locator;
    readonly navContactUs: Locator;
    readonly signupName: Locator;
    readonly signupEmail:Locator;
    readonly signupButton: Locator;
    readonly signupFirstName: Locator;
    readonly signupLastName: Locator;
    readonly signupCompany: Locator;
    readonly signupAddress: Locator;
    readonly signupAddress2: Locator;
    readonly signupCountry: Locator;
    readonly signupState: Locator;
    readonly signupCity: Locator;
    readonly signupZipcode: Locator;
    readonly signupMobileNumber: Locator;
    readonly signupCreateAccountButton: Locator;
    readonly signupPassword: Locator;
    readonly ContinueButton: Locator;
    readonly loginAsText: Locator;
    readonly loginDeleteAccount: Locator;
    readonly logoutButton : Locator;
    readonly successAccountDeleted: Locator;


    constructor (page : Page){
        // i means case insensitive
        this.page = page ;
        this.navHome = page.getByRole('link', { name: /Home/i });
        this.navProducts = page.getByRole('link', { name: /Products/i });
        this.navCart = page.getByRole('link', { name: /Cart/i });
        this.navSignUpLogin = page.getByRole('link', { name: /Signup \/ Login/i });
        this.navTestCases = page.getByRole('link', { name: /Test Cases/i }).first();
        this.navApiTesting = page.getByRole('link', { name: /API Testing/i }).first();
        this.navVideoTutorials = page.getByRole('link', { name: /Video Tutorials/i });
        this.navContactUs = page.getByRole('link', { name: /Contact Us/i });

        this.signupName = page.getByRole('textbox', { name: 'Name' });
        this.signupEmail = page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address');
        this.signupButton = page.getByRole('button', { name: 'Signup' });
        this.signupPassword = page.getByRole('textbox', { name: 'Password *' })
        this.signupFirstName = page.getByRole('textbox', { name: 'First name *' });
        this.signupLastName = page.getByRole('textbox', { name: 'Last name *' });
        this.signupCompany = page.getByRole('textbox', { name: 'Company', exact: true });
        this.signupAddress = page.getByRole('textbox', { name: 'Address * (Street address, P.' });
        this.signupAddress2 = page.getByRole('textbox', { name: 'Address 2' });
        this.signupCountry = page.getByLabel('Country *');
        this.signupState = page.getByRole('textbox', { name: 'State *' });
        this.signupCity = page.getByRole('textbox', { name: 'City * Zipcode *' });
        this.signupZipcode = page.locator('#zipcode');
        this.signupMobileNumber = page.getByRole('textbox', { name: 'Mobile Number *' })
        this.signupCreateAccountButton = page.getByRole('button', { name: 'Create Account' });
        this.ContinueButton = page.getByRole('link', { name: 'Continue' });

        this.loginAsText = page.getByText('Logged in as');
        this.loginDeleteAccount = page.getByRole('link', { name: /Delete Account/i });
        this.logoutButton=  page.getByRole('link', { name: /Logout/i })
        this.successAccountDeleted = page.getByText('Account Deleted!');
    }

    async visit(){
        await this.page.goto('http://automationexercise.com');
    }

    async verifyNavMenus(){
        const navList = [this.navHome, this.navProducts, this.navCart, this.navSignUpLogin, this.navTestCases, this.navApiTesting,this.navVideoTutorials, this.navContactUs];
        for(const index of navList){
            await expect(index).toBeVisible();
        }
    }

    async verifyHomeHeader(){
        await expect(this.page).toHaveTitle('Automation Exercise');
    }

    async clickSignUpLogin(){
        await this.navSignUpLogin.click();
    }

    async verifyNewUserSignUpVisibility(){
        await expect(this.page).toHaveTitle('Automation Exercise - Signup / Login');
    }

    async enterRegisterNameAndPassword(signupName : string, signupEmail: string){
        await this.signupName.fill(signupName);
        await this.signupEmail.fill(signupEmail);
    }

    async clickSignUpButton(){
        await this.signupButton.click();
    }

    async verifyEnterAccountInformationVisibility(){
        await expect(this.page).toHaveTitle('Automation Exercise - Signup');
        await expect(this.page).toHaveURL(/signup/)
        const fillDetailsList = [this.signupFirstName, this.signupLastName, 
            this.signupCompany, this.signupAddress, this.signupAddress2,
            this.signupCountry, this.signupState, this.signupCity, this.signupZipcode, this.signupMobileNumber, this.signupCreateAccountButton];
        for (const index of fillDetailsList){
            await expect(index).toBeVisible();
        }
    }

    async fillSignupDetails(){
        await this.signupPassword.fill('DubeePassword')
        await this.signupFirstName.fill('Dubee fname');
        await this.signupLastName.fill('Dubee lname');
        await this.signupCompany.fill('Dubee Company');
        await this.signupAddress.fill('123 Dubee Address');
        await this.signupAddress2.fill('456 Dubee Address');
        await this.signupCountry.selectOption('Singapore');
        await this.signupState.fill('NCR');
        await this.signupCity.fill('Manila');
        await this.signupZipcode.fill('1000');
        await this.signupMobileNumber.fill('09123456789');
    }

    async clickCreateAccountButton(){
        await this.signupCreateAccountButton.click();
    }

    async verifySuccessAccountCreated(){
        await expect(this.page).toHaveTitle('Automation Exercise - Account Created');
        await expect(this.page).toHaveURL(/account_created/);
    }

    async clickContinueButton(){
        await this.ContinueButton.click();
    }

    async verifyLoginAsUsernameVisibility(signupName: string){
        await expect(this.loginAsText).toContainText(signupName);
        await expect(this.loginDeleteAccount).toBeVisible();
        await expect(this.logoutButton).toBeVisible();
    }
    
    async clickLoginDeleteButton(){
        await this.loginDeleteAccount.click();
    }

    async verifySuccessAccountDeleted(){
        await expect(this.successAccountDeleted).toBeVisible();
        this.clickContinueButton();
    }
 
}