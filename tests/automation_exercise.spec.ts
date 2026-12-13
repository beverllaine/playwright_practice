import { test } from '../fixtures/pom_fixture';
import loginFromAutomationExer from '../test-data/loginAutomationExerciseCredential.json';
import registerUserData from '../test-data/registerAutomationExercise.json';

test.describe('Test Suite Automation Exercise', () => {

    test.describe.configure({ mode: 'serial' });

    test('Register User', async ({ home, navmenus, loginUser, registerUser, uniqueSignupCredential }) => {
        await home.visit();
        await navmenus.verifyNavMenus();
        await home.verifyHomeHeader();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await registerUser.enterRegisterNameAndPassword(uniqueSignupCredential.signupName, uniqueSignupCredential.signupEmail);
        await registerUser.clickSignUpButton();

        await registerUser.verifyEnterAccountInformationVisibility();
        await registerUser.fillSignupDetails(registerUserData.registerPassword,
            registerUserData.registerFirstName, registerUserData.registerLastName,
            registerUserData.registerCompany, registerUserData.registerAddress,
            registerUserData.registerAddress2, registerUserData.registerCountry,
            registerUserData.registerState, registerUserData.registerCity,
            registerUserData.registerZipcode, registerUserData.registerMobileNumber);
        await registerUser.clickCreateAccountButton();
        await registerUser.verifySuccessAccountCreated();
        await loginUser.clickContinueButton();
        await loginUser.verifySuccessLogin(uniqueSignupCredential.signupName);
        await loginUser.clickLogoutButton();
    });

    test('Login User', async ({ home, navmenus, loginUser, registerUser, uniqueSignupCredential }) => {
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

    });

    test(`Login User - ${loginFromAutomationExer.validCredential.username}`, async ({ home, navmenus, loginUser, registerUser }) => {
        await home.visit();
        await navmenus.verifyNavMenus();
        await home.verifyHomeHeader();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await loginUser.enterLoginCredentials(loginFromAutomationExer.validCredential.email, loginFromAutomationExer.validCredential.password);
        await loginUser.clickLoginButton();
        await loginUser.verifySuccessLogin(loginFromAutomationExer.validCredential.username);
        await loginUser.clickLogoutButton();
    });

    test(`Login User - ${loginFromAutomationExer.invalidCredential.username}`, async ({ home, navmenus, loginUser, registerUser }) => {
        await home.visit();
        await navmenus.verifyNavMenus();
        await home.verifyHomeHeader();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await loginUser.enterLoginCredentials(loginFromAutomationExer.invalidCredential.email, loginFromAutomationExer.invalidCredential.password);
        await loginUser.clickLoginButton();
        await loginUser.verifyErrorInLogin();
    })

    test('TC5: Register User with Existing Email', async ({ home, navmenus, registerUser, uniqueSignupCredential }) => {
        await home.visit();
        await navmenus.verifyNavMenus();
        await home.verifyHomeHeader();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await registerUser.enterRegisterNameAndPassword(uniqueSignupCredential.signupName, loginFromAutomationExer.validCredential.email);
        await registerUser.clickSignUpButton();
        await registerUser.verifyEmailAddressAlreadyExist();
    })
});