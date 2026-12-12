//Documentaion: This is Non Dynamic Data Driven Test or Single Data Driven Test.
//  The test data is stored in a JSON file and imported into the test file. 

import {test} from '../fixtures/sauce_demo_fixtures';
import loginData from '../test-data/loginData.json';


test.describe('Login Tests', () => {

    test('Valid User Login', async ({ loginPageFixture }) => {
        await loginPageFixture.gotoLoginPage();
        await loginPageFixture.loginCredentials(
            loginData.validUser.username,
            loginData.validUser.password
        );
        await loginPageFixture.verfiySucessfulLogin();

    }),
    test('Invalid User Login',async ({loginPageFixture}) =>{
        await loginPageFixture.gotoLoginPage();
        await loginPageFixture.loginCredentials(
            loginData.invalidUser.username,
            loginData.invalidUser.password
        );
        await loginPageFixture.verfiyErrorMessage();
    })

});