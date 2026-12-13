import {expect, Page, Locator} from '@playwright/test';


export class RegisterUser{
    readonly page : Page;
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

    readonly successNewUserSignup: Locator;
    readonly errorExistingEmailAddress: Locator;



    constructor (page : Page){
        // i means case insensitive
        this.page = page ;
        this.successNewUserSignup = page.getByRole('heading', { name: 'New User Signup!' });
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
        this.errorExistingEmailAddress = page.getByText('Email Address already exist!');
    }


    async verifyNewUserSignUpVisibility(){
        await expect(this.successNewUserSignup).toBeVisible();
    }

    async enterRegisterNameAndPassword(name : string, email: string){
        await this.signupName.fill(name);
        await this.signupEmail.fill(email);
    }

    async clickSignUpButton(){
        await this.signupButton.click();
    }

    async verifyEnterAccountInformationVisibility(){
        const fillDetailsList = [this.signupFirstName, this.signupLastName, 
            this.signupCompany, this.signupAddress, this.signupAddress2,
            this.signupCountry, this.signupState, this.signupCity, this.signupZipcode, this.signupMobileNumber, this.signupCreateAccountButton];
        for (const index of fillDetailsList){
            await expect(index).toBeVisible();
        }
    }

    async fillSignupDetails( password: string, firstName: string, lastName: string, company: string, address: string, address2: string, country: string, state: string, city: string, zipcode: string, mobileNumber: string){
        await this.signupPassword.fill(password);
        await this.signupFirstName.fill(firstName);
        await this.signupLastName.fill(lastName);
        await this.signupCompany.fill(company);
        await this.signupAddress.fill(address);
        await this.signupAddress2.fill(address2);
        await this.signupCountry.selectOption(country);
        await this.signupState.fill(state);
        await this.signupCity.fill(city);
        await this.signupZipcode.fill(zipcode);
        await this.signupMobileNumber.fill(mobileNumber);
    }

    async clickCreateAccountButton(){
        await this.signupCreateAccountButton.click();
    }

    async verifySuccessAccountCreated(){
        await expect(this.page).toHaveTitle('Automation Exercise - Account Created');
        await expect(this.page).toHaveURL(/account_created/);
    }
 
    async verifyEmailAddressAlreadyExist(){
        await expect(this.errorExistingEmailAddress).toBeVisible();
    }
}