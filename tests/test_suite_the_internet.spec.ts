import {test} from '../fixtures/pom_fixture';

test.describe('The Internet', { tag :'@smoke' }, () => {

    test('AB Testing', async({ abTest }) =>{
        await abTest.visit();
    });

    test('Add Remove Element', async({addRemoveElement}) =>{
        await addRemoveElement.visit();
        await addRemoveElement.verifyPageAddRemoveElement();
        await addRemoveElement.clickAddButton();
        await addRemoveElement.verifyDeleteButton();
        await addRemoveElement.clickDeleteButton();
        await addRemoveElement.verifyDeleteButtonDisappear();
        await addRemoveElement.verifyExistingComponentsAreVisible();
    });

    test('Accessibility Issues',async({accessibilityIssues})=>{
        await accessibilityIssues.visit();
        await accessibilityIssues.verifyPageContent();
        await accessibilityIssues.clickShowTheFixPage();
        await accessibilityIssues.verifySubtextChanges();
    });

    test('Advanced Iframes', async ({ advancedIframes }) =>{
        await advancedIframes.visit();
        await advancedIframes.verifyPageContent();
        await advancedIframes.clickFrameSandbox();
        await advancedIframes.verifyMessageSent();
        await advancedIframes.inputText();
        await advancedIframes.clickFrameSandboxInTextbox();
        await advancedIframes.verifyButtonFrameSanboxInTextbox();
        await advancedIframes.resetInputText();
    });

    test('Shadowdom Advanced', async ({ shadowdomAdvanced }) =>{
        await shadowdomAdvanced.visit();
        //await instance_shadowdomadvanced.addInitScript();
        await shadowdomAdvanced.verifyPageContent();
        await shadowdomAdvanced.clickNestedShadowdomButton();
        await shadowdomAdvanced.verifySuccessTextInNestedShadowRoots();
        await shadowdomAdvanced.clickStarButton();
        await shadowdomAdvanced.verifySuccessTextInStarButton();
    });

});
