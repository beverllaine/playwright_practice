import { test } from '../fixtures/sauce_demo_fixtures';
import { readCSV } from '../utils/csvReader';


test.describe('Login Tests',{tag:'@smoke'}, () => {

    const getCsvRecords = readCSV('test-data/loginData.csv');
    getCsvRecords.forEach((data:any) => {

        if (data.run !== 'true') return;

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