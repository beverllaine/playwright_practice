import { test } from '../fixtures/sauce_demo_fixtures';
import { readExcel } from '../utils/excelReader';


test.describe('Login Tests via Excel',{tag:'@smoke'}, () => {

    const getConvertedExcelData: columnInExcel[] = readExcel('./test-data/loginDataExcel.xlsx', 'Sheet1');

    for(const data of getConvertedExcelData){

        if(data.run !== 'yes') continue;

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
    }
});