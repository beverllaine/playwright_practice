import {test as base} from '@playwright/test';
import {LoginPage} from '../page-objects/sauce_demo/loginPage';

type MyFixture ={
    loginPageFixture: LoginPage;
};

export const test = base.extend<MyFixture>({
    loginPageFixture: async({ page}, use) =>{
        const loginPageFixture = new LoginPage(page);
        await use(loginPageFixture);
    }
})