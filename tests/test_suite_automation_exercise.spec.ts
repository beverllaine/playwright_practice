import { test } from '../fixtures/pom_fixture';


test.describe('Test Suite Automatio Exercise', async ()=>{

    test('Register User', async({ registerUser })=>{
        await registerUser.visit();
        await registerUser.verifyNavMenus();
        await registerUser.verifyHomeHeader();
        await registerUser.clickSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await registerUser.enterRegisterNameAndPassword();
        await registerUser.clickSignUpButton();
        await registerUser.verifyEnterAccountInformationVisibility();
        await registerUser.fillSignupDetails();
        await registerUser.clickCreateAccountButton();
        await registerUser.verifySuccessAccountCreated();
        await registerUser.clickAccountCreatedContinueButton();
        await registerUser.verifyLoginAsUsernameVisibility();

    });
});