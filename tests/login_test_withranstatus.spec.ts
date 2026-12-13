import { test } from '../fixtures/sauce_demo_fixtures';
import loginData from '../test-data/loginDataWithRanStatus.json';

test.describe('Login Tests',{tag:'@smoke'}, () => {
    
    loginData.forEach((data) => {

        if (!data.run) return;

        test(`User Login - ${data.username}`, async ({ loginPageFixture }) => {
            await loginPageFixture.gotoLoginPage();
            await loginPageFixture.loginCredentials(
                data.username,
                data.password
            );
            if (data.expected === 'success') {
                await loginPageFixture.verfiySucessfulLogin();
            }
            else {
                await loginPageFixture.verfiyErrorMessage();
            }

        })

    })
});