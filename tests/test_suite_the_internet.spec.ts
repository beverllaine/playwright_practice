import {test} from '@playwright/test';
import { ABTest } from '../page-objects/ab_test';
import { AccessibilityIssues } from '../page-objects/accessiblity_issues';
import { AddRemoveElement } from '../page-objects/add_remove_element';
import { AdvancedIframes } from '../page-objects/advanced_iframes';

test('AB Testing', async({ page }) =>{
    const instance_abtest = new ABTest(page);
    await instance_abtest.visit();
})

test('Accessibility Issues',async({page})=>{
    const instance_accessibilityissues = new AccessibilityIssues(page);
    await instance_accessibilityissues.visit();
    await instance_accessibilityissues.verifyPageContent();
    await instance_accessibilityissues.clickShowTheFixPage();
    await instance_accessibilityissues.verifySubtextChanges();
})

test('Add and Remove Element', async ({ page })=>{
    const instance_addremoveelement = new AddRemoveElement(page);
    await instance_addremoveelement.visit();
    await instance_addremoveelement.verifyPageAddRemoveElement();
    await instance_addremoveelement.clickAddButton();
    await instance_addremoveelement.verifyDeleteButton();
    await instance_addremoveelement.clickDeleteButton();
    await instance_addremoveelement.verifyDeleteButtonDisappear();
    await instance_addremoveelement.verifyExistingComponentsAreVisible();
})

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
})