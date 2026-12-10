import {test} from '@playwright/test';
import { ABTest } from '../page-objects/ab_test';
import { AccessibilityIssues } from '../page-objects/accessiblity_issues';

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