import { test } from '../fixtures/pom_fixture';

test.describe('Test Suite Automatio Exercise', ()=>{

    test.describe.configure({mode:'serial'});

    test('Register User', async({ home,navmenus,loginUser, registerUser, uniqueSignupCredential })=>{
        await home.visit();
        await navmenus.verifyNavMenus();
        await home.verifyHomeHeader();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await registerUser.enterRegisterNameAndPassword(uniqueSignupCredential.signupName, uniqueSignupCredential.signupEmail);
        await registerUser.clickSignUpButton();

        await registerUser.verifyEnterAccountInformationVisibility();
        await registerUser.fillSignupDetails();
        await registerUser.clickCreateAccountButton();
        await registerUser.verifySuccessAccountCreated();
        await loginUser.clickContinueButton();
        await loginUser.verifySuccessLogin(uniqueSignupCredential.signupName);
        //await registerUser.clickLoginDeleteButton();
        //await registerUser.verifySuccessAccountDeleted();
        await loginUser.clickLogoutButton();
    });

    test('Login User', async ({ home,navmenus, loginUser, registerUser, uniqueSignupCredential})=>{
        await home.visit();
        await navmenus.verifyNavMenus();
        await home.verifyHomeHeader();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await loginUser.enterLoginCredentials(uniqueSignupCredential.signupEmail, 'DubeePassword');
        await loginUser.clickLoginButton();
        await loginUser.verifySuccessLogin(uniqueSignupCredential.signupName);
        await navmenus.clickDeleteButton();
        await loginUser.verifySuccessAccountDeleted();
        await loginUser.clickContinueButton()
    })
});