import { test } from '../fixtures/pom_fixture';


test.describe('Test Suite Automatio Exercise', async ()=>{

    test('Register User', async({ registerUser, uniqueSignupCredential })=>{
        await registerUser.visit();
        await registerUser.verifyNavMenus();
        await registerUser.verifyHomeHeader();
        await registerUser.clickSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await registerUser.enterRegisterNameAndPassword(uniqueSignupCredential.signupName, uniqueSignupCredential.signupEmail);
        await registerUser.clickSignUpButton();
        await registerUser.verifyEnterAccountInformationVisibility();
        await registerUser.fillSignupDetails();
        await registerUser.clickCreateAccountButton();
        await registerUser.verifySuccessAccountCreated();
        await registerUser.clickContinueButton();
        await registerUser.verifyLoginAsUsernameVisibility(uniqueSignupCredential.signupName);
        await registerUser.clickLoginDeleteButton();
        await registerUser.verifySuccessAccountDeleted();
    });
});