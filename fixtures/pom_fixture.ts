import { test as base} from '@playwright/test';
import {RegisterUser} from '../page-objects/automation_exercise/register_user';
import { ABTest } from '../page-objects/the_internet/ab_test';
import {AccessibilityIssues} from '../page-objects/the_internet/accessiblity_issues'
import { AddRemoveElement } from '../page-objects/the_internet/add_remove_element';
import { AdvancedIframes } from '../page-objects/the_internet/advanced_iframes';
import { ShadowdomAdvanced } from '../page-objects/the_internet/shadowdom_advanced';


type MyFixture ={
    registerUser : RegisterUser;
    abTest: ABTest;
    accessibilityIssues : AccessibilityIssues;
    addRemoveElement: AddRemoveElement;
    advancedIframes: AdvancedIframes;
    shadowdomAdvanced: ShadowdomAdvanced;
    uniqueSignupCredential: {signupName: string ; signupEmail: string};
};

export const test = base.extend<MyFixture>({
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
    uniqueSignupCredential: async ({}, use) => {
        const someDate = Date.now();
        await use({ signupName: `Dubee_${someDate}`,
            signupEmail: `Dubee_${someDate}@email.com`
         });
    },



});

export { expect } from '@playwright/test';