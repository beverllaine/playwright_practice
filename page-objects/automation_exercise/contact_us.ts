import { expect, Locator, Page } from '@playwright/test';
import path from 'path';

export class ContactUs{
    readonly page : Page;
    readonly getInTouchHeader: Locator;
    readonly contactusName: Locator;
    readonly contactusEmail: Locator;
    readonly contactusSubject: Locator;
    readonly contactusMessage: Locator;
    readonly contactusChooseFile: Locator;
    readonly contactusSubmit: Locator;
    readonly successMessageAfterSubmit: Locator;
    readonly contactusHomeButton: Locator;


    constructor (page : Page){
        this.page = page;
        this.getInTouchHeader = page.getByRole('heading', { name: 'Get In Touch' });
        this.contactusName = page.getByRole('textbox', { name: 'Name' });
        this.contactusEmail = page.getByRole('textbox', { name: 'Email', exact: true });
        this.contactusSubject = page.getByRole('textbox', { name: 'Subject' });
        this.contactusMessage = page.getByRole('textbox', { name: 'Your Message Here' });
        this.contactusChooseFile = page.locator('input[name="upload_file"]');
        this.contactusSubmit = page.getByRole('button', { name: 'Submit' });
        this.successMessageAfterSubmit = page.locator("xpath=//*[contains(text(),'Success! Your details have been submitted successfully.')]").first();
        this.contactusHomeButton = page.locator("a[class='btn btn-success']");

    }

    async verifyGetInTouchVisibility(){
        const contactUsFormElements = [this.getInTouchHeader, this.contactusName, this.contactusEmail, this.contactusSubject, this.contactusMessage, this.contactusChooseFile, this.contactusSubmit];
        for (const item of contactUsFormElements){
            await expect(item).toBeVisible();
        }
    }

    async fillContactUsForm(name:string, email:string,subject:string,message:string){
        await this.contactusName.fill(name);
        await this.contactusEmail.fill(email);
        await this.contactusSubject.fill(subject);
        await this.contactusMessage.fill(message);
    }

    async clickUploadFileButton(){ 
        const filePath = path.join(__dirname, '../../test-data/img.png');
        console.log('File Path:', filePath);

        await this.contactusChooseFile.setInputFiles(filePath);  
    }

    async clickSubmitButton(){
        await this.contactusSubmit.click();
    }

    async pressOKInDialogAlert(){
        await this.page.on('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept();
        })
        await this.contactusSubmit.click();
    }

    async verifySuccessMessage(){
        await expect(this.successMessageAfterSubmit).toBeVisible();
    }
    async clickContactusHomeButton(){
        await this.contactusHomeButton.click();
    }
}
