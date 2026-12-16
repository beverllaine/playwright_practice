import { test } from '../fixtures/pom_fixture';
import loginFromAutomationExer from '../test-data/loginAutomationExerciseCredential.json';
import registerUserData from '../test-data/registerAutomationExercise.json';
import contactusData from '../test-data/contactUsDetails.json';
import productDetails from '../test-data/productDetails.json';
import addedProductsInCart from '../test-data/addedProductsInCart.json';

test.describe('Test Suite Automation Exercise', () => {

    test.describe.configure({ mode: 'serial' });

    test('Register User', async ({ home, navmenus, loginUser, registerUser, uniqueSignupCredential }) => {
        await home.gotoAutomationExercisePage();
        await navmenus.verifyNavMenus();
        await home.verifyHomeCarousel();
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
        await home.gotoAutomationExercisePage();
        await navmenus.verifyNavMenus();
        await home.verifyHomeCarousel();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await loginUser.enterLoginCredentials(uniqueSignupCredential.signupEmail, 'DubeePassword');
        await loginUser.clickLoginButton();
        await loginUser.verifySuccessLogin(uniqueSignupCredential.signupName);
        await navmenus.clickNavDelete();
        await loginUser.verifySuccessAccountDeleted();
        await loginUser.clickContinueButton()

    });

    test(`Login User - ${loginFromAutomationExer.validCredential.username}`, async ({ home, navmenus, loginUser, registerUser }) => {
        await home.gotoAutomationExercisePage();
        await navmenus.verifyNavMenus();
        await home.verifyHomeCarousel();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await loginUser.enterLoginCredentials(loginFromAutomationExer.validCredential.email, loginFromAutomationExer.validCredential.password);
        await loginUser.clickLoginButton();
        await loginUser.verifySuccessLogin(loginFromAutomationExer.validCredential.username);
        await loginUser.clickLogoutButton();
    });

    test(`Login User - ${loginFromAutomationExer.invalidCredential.username}`, async ({ home, navmenus, loginUser, registerUser }) => {
        await home.gotoAutomationExercisePage();
        await navmenus.verifyNavMenus();
        await home.verifyHomeCarousel();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await loginUser.enterLoginCredentials(loginFromAutomationExer.invalidCredential.email, loginFromAutomationExer.invalidCredential.password);
        await loginUser.clickLoginButton();
        await loginUser.verifyErrorInLogin();
    });

    test('TC5: Register User with Existing Email', async ({ home, navmenus, registerUser, uniqueSignupCredential }) => {
        await home.gotoAutomationExercisePage();
        await navmenus.verifyNavMenus();
        await home.verifyHomeCarousel();
        await navmenus.clickNavSignUpLogin();
        await registerUser.verifyNewUserSignUpVisibility();
        await registerUser.enterRegisterNameAndPassword(uniqueSignupCredential.signupName, loginFromAutomationExer.validCredential.email);
        await registerUser.clickSignUpButton();
        await registerUser.verifyEmailAddressAlreadyExist();
    });

    test('TC6: Contact Us Form', async ({ home, navmenus, contactus }) => {
        await home.gotoAutomationExercisePage();
        await navmenus.verifyNavMenus();
        await home.verifyHomeCarousel();
        await navmenus.clickNavContactUs();
        await contactus.verifyGetInTouchVisibility();
        await contactus.fillContactUsForm(contactusData.name, contactusData.email, contactusData.subject, contactusData.message);
        await contactus.clickUploadFileButton();
        await contactus.clickSubmitButton();
        await contactus.pressOKInDialogAlert();
        await contactus.clickSubmitButton();
        await contactus.verifySuccessMessage();
        await contactus.clickContactusHomeButton();
        await home.verifyHomeCarousel();
    });
    test('TC7:Verify Test Case Page', async ({ home, testcases, productspage }) => {
        await home.gotoAutomationExercisePage();
        await home.verifyHomeCarousel();
        await home.clickCarouselTestCaseButton();
        await productspage.closeRandomAds();
        await testcases.verifyTestCasesPage();
    });
    test('TC8: Verify All Products and Product Details Page', async ({ home, navmenus, productspage }) => {
        await home.gotoAutomationExercisePage();
        await home.verifyHomeCarousel();
        await navmenus.clickNavProducts();
        await productspage.closeRandomAds();
        await productspage.verifyProductsPage();
        await productspage.selectProductItem();
        await productspage.verifyProductDetailsPage();
        await productspage.verifyProductInformation(productDetails.name,
            productDetails.category, productDetails.amount,
            productDetails.availability, productDetails.condition,
            productDetails.brand);
    });
    test('TC9:Search Product', async ({ home, navmenus, productspage }) => {
        await home.gotoAutomationExercisePage();
        await home.verifyHomeCarousel();
        await navmenus.clickNavProducts();
        await productspage.closeRandomAds();
        await productspage.verifyProductsPage();
        await productspage.searchProduct(productDetails.name);
        await productspage.verifySingleProductResult(productDetails.name, productDetails.amount);
    });
    test('TC10: Verify Subscription in home page', async ({ home }) => {
        await home.gotoAutomationExercisePage();
        await home.verifyHomeCarousel();
        await home.submitSubcription(loginFromAutomationExer.validCredential.email);
        await home.verifySuccessSubscription();
    });
    test('TC11: Verify Subscription in Cart page', async ({ home, navmenus, productspage, cartspage }) => {
        await home.gotoAutomationExercisePage();
        await home.verifyHomeCarousel();
        await navmenus.clickNavCarts();
        await productspage.closeRandomAds();
        await cartspage.verifyCartPage();
        await home.submitSubcription(loginFromAutomationExer.validCredential.email);
        await home.verifySuccessSubscription();
    });
    test('TC12:Add Products in Cart', async ({ home, navmenus, productspage , cartspage}) => {
        
        await home.gotoAutomationExercisePage();
        await home.verifyHomeCarousel();
        await navmenus.clickNavProducts();
        await productspage.closeRandomAds();
        await productspage.verifyProductsPage();
        await productspage.addFirstProductToCart();
        await productspage.addSecondProductToCart();

        for(const data of addedProductsInCart ){
            await cartspage.verifyBothProductsInCart(data.index, data.price,data.quantity,data.total);
        };
    });

    test('TC13: Verify Product quantity in Cart', async ({ home, productspage, cartspage }) => {
        await home.gotoAutomationExercisePage();
        await home.verifyHomeCarousel();
        await home.clickFirstProductViewLink();
        await productspage.verifyProductDetailsPage();
        await productspage.setProductQuantity('4');
        await productspage.addProductToCartFromDetails();
        await productspage.clickViewCartButton();
        await cartspage.verifyProductQuantity('4');
    });

});