import { test as base} from '@playwright/test';
import {RegisterUser} from '../page-objects/automation_exercise/register_user';
import { ABTest } from '../page-objects/the_internet/ab_test';
import {AccessibilityIssues} from '../page-objects/the_internet/accessiblity_issues'
import { AddRemoveElement } from '../page-objects/the_internet/add_remove_element';
import { AdvancedIframes } from '../page-objects/the_internet/advanced_iframes';
import { ShadowdomAdvanced } from '../page-objects/the_internet/shadowdom_advanced';
import { LoginUser } from '../page-objects/automation_exercise/login_user'
import {Home} from '../page-objects/automation_exercise/home'
import { NavMenus } from '../page-objects/automation_exercise/navmenus';
import {ContactUs} from '../page-objects/automation_exercise/contact_us';
import { TestCases } from '../page-objects/automation_exercise/test_cases';
import { ProductsPage } from '../page-objects/automation_exercise/products';
import { CartsPage} from '../page-objects/automation_exercise/cart.ts';


type MyFixture ={
    registerUser : RegisterUser;
    abTest: ABTest;
    accessibilityIssues : AccessibilityIssues;
    addRemoveElement: AddRemoveElement;
    advancedIframes: AdvancedIframes;
    shadowdomAdvanced: ShadowdomAdvanced;
    loginUser: LoginUser;
    home:Home;
    navmenus: NavMenus;
    contactus: ContactUs
    testcases: TestCases;
    productspage: ProductsPage;
    cartspage: CartsPage;
};

type MyWorkerFixture ={
    uniqueSignupCredential: {signupName: string ; signupEmail: string};
};

export const test = base.extend<MyFixture,MyWorkerFixture >({
    registerUser : async({ page }, use) =>{
        const registerUser = new RegisterUser(page);
        await use(registerUser);
    },
    abTest : async ({page}, use) =>{
        const abTest = new ABTest(page);
        await use(abTest);
    },
    accessibilityIssues : async({page}, use) =>{
        const  accessibilityIssues = new AccessibilityIssues(page);
        await use(accessibilityIssues);
    },
    addRemoveElement :async ({ page }, use)=>{
        const addRemoveElement = new AddRemoveElement(page);
        await use(addRemoveElement);
    },
    advancedIframes : async ({ page }, use) =>{
        const advancedIframes = new AdvancedIframes(page);
        await use(advancedIframes);
    },
    shadowdomAdvanced : async ({ page }, use) =>{
        const shadowdomAdvanced = new ShadowdomAdvanced(page);
        await use(shadowdomAdvanced);
    },
    loginUser: async({ page }, use)=>{
        const loginUser = new LoginUser(page);
        await use(loginUser);
    },
    home: async({page}, use)=>{
        const home = new Home(page);
        await use(home);
    },
    navmenus : async({ page }, use)=>{
        const navmenus = new NavMenus(page);
        await use(navmenus);
    },
    contactus : async({ page }, use)=>{
        const contactus = new ContactUs(page);
        await use(contactus);
    },
    testcases : async({ page }, use)=>{
        const testcases = new TestCases(page);
        await use(testcases);
    },
    productspage : async({ page }, use)=>{
        const productspage= new ProductsPage(page);
        await use(productspage);
    },
    cartspage : async({ page }, use) => {
        const cartspage = new CartsPage(page);
        await use(cartspage);
    },
    uniqueSignupCredential : [async({}, use )=>{
        const someDate = Date.now();
        await use({signupName : `dubee${someDate}`,
           signupEmail: `dubee${someDate}@email.com` 
        });
    }, 
    {scope: 'worker'}],


});

//export { expect } from '@playwright/test';