import {test} from '@playwright/test';
import { ABTest } from '../page-objects/the_internet/ab_test';
import { AccessibilityIssues } from '../page-objects/the_internet/accessiblity_issues';
import { AddRemoveElement } from '../page-objects/the_internet/add_remove_element';
import { AdvancedIframes } from '../page-objects/the_internet/advanced_iframes';
import { ShadowdomAdvanced } from '../page-objects/the_internet/shadowdom_advanced';

test.describe('The Internet', { tag :'@smoke' }, () => {

    test('AB Testing', async({ page }) =>{
        const instance_abtest = new ABTest(page);
        await instance_abtest.visit();
    });

    test('Add Remove Element', async({page}) =>{
        const instance_addremoveelement = new AddRemoveElement (page);
        await instance_addremoveelement.visit();
        await instance_addremoveelement.verifyPageAddRemoveElement();
        await instance_addremoveelement.clickAddButton();
        await instance_addremoveelement.verifyDeleteButton();
        await instance_addremoveelement.clickDeleteButton();
        await instance_addremoveelement.verifyDeleteButtonDisappear();
        await instance_addremoveelement.verifyExistingComponentsAreVisible();
    });

    test('Accessibility Issues',async({page})=>{
        const instance_accessibilityissues = new AccessibilityIssues(page);
        await instance_accessibilityissues.visit();
        await instance_accessibilityissues.verifyPageContent();
        await instance_accessibilityissues.clickShowTheFixPage();
        await instance_accessibilityissues.verifySubtextChanges();
    });

    test('Advanced Iframes', async ({ page }) =>{
        const instance_advancediframes = new AdvancedIframes(page);
        await instance_advancediframes.visit();
        await instance_advancediframes.verifyPageContent();
        await instance_advancediframes.clickFrameSandbox();
        await instance_advancediframes.verifyMessageSent();
        await instance_advancediframes.inputText();
        await instance_advancediframes.clickFrameSandboxInTextbox();
        await instance_advancediframes.verifyButtonFrameSanboxInTextbox();
        await instance_advancediframes.resetInputText();
    });

    test('Shadowdom Advanced', async ({ page }) =>{
        const instance_shadowdomadvanced = new ShadowdomAdvanced(page);
        await instance_shadowdomadvanced.visit();
        //await instance_shadowdomadvanced.addInitScript();
        await instance_shadowdomadvanced.verifyPageContent();
        await instance_shadowdomadvanced.clickNestedShadowdomButton();
        await instance_shadowdomadvanced.verifySuccessTextInNestedShadowRoots();
        await instance_shadowdomadvanced.clickStarButton();
        await instance_shadowdomadvanced.verifySuccessTextInStarButton();
    });

});