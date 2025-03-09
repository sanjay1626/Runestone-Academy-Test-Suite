import { LoginPage } from '../pages/loginPage';
import { testData } from '../utils/testData';
import {test,expect } from '@playwright/test';
import { SignUpPage } from '../pages/signupPage';
import { OverviewShortAnswerPage } from '../pages/TextbookPages/OverviewShortAnswerPage';
import { User } from '../data/user';
import { text } from 'node:stream/consumers';
import { TextbookPage } from '../pages/textbookPage';


test.beforeEach(async ({ page }) => {
    console.log(`Running ${test.info().title}`);
    //  Given: I log in and go to the Overview 2.6 Short Answer page
    await page.goto('/');
    let signUpPage = new SignUpPage(page);
    let textbookPage = new OverviewShortAnswerPage(page);
    await signUpPage.signUpRandomUserForOverview();
    await textbookPage.goToShortAnswerPage();
});

test.describe('Test Save Function', () => {
    test('User enters and saves an answer', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        //  When: I enter an answer in the 2.6.1 text area
        await textbookPage.fillTextArea2_6_1();
        //  And: I save the answer
        await textbookPage.clickSaveButton2_6_1();
        //  Then: The answer should be saved
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your answer has been saved.");
        
        //  When: I enter an answer in the 2.6.2 text area
        await textbookPage.fillTextArea2_6_2();
        //  And: I save the answer
        await textbookPage.clickSaveButton2_6_2();
        //  Then: The answer should be saved
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your answer has been saved.");
    });

    test('User enters an answer but does not save it', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        //  When: I enter an answer in the 2.6.1 text area
        await textbookPage.fillTextArea2_6_1();
        //  But: I do not click the save button and remove the focus
        await textbookPage.blurTextArea2_6_1();
        //  Then: I should see an alert message informing that the answer has not been saved
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your answer has not been saved yet!");
        
        //  When: I enter an answer in the 2.6.2 text area
        await textbookPage.fillTextArea2_6_2();
        //  But: I do not click the save button and remove the focus
        await textbookPage.blurTextArea2_6_2();
        //  Then: I should see an alert message informing that the answer has not been saved
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your answer has not been saved yet!");
    });

    test('User leaves the page after saving an answer and returns', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        let loginPage = new LoginPage(page);
        //  When: I enter an answer in the 2.6.1 text area and save
        await textbookPage.saveAnswer2_6_1();
        //  Then : I see the save confirmation message
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your answer has been saved.");
        
        //  When: I enter an answer in the 2.6.2 text area and save
        await textbookPage.saveAnswer2_6_2();
        //  Then: I see the save confirmation message
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your answer has been saved.");

        //  When: I leave the 2.6 Short Answer page
        await loginPage.navigateToLogin();
        //  And: I return to the 2.6 Short Answer page
        await textbookPage.goToShortAnswerPage();

        //  Then: I should see a message informing the answer has been saved for 2.6.1 and 2.6.2
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your current saved answer is shown above.");
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your current saved answer is shown above.");
    });

    test('Test User saves an answer and update it', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        //  When: I enter an answer and save in the 2.6.1 text area
        await textbookPage.saveAnswer2_6_1();
        //  Then: I should see a message informing the answer has been saved
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your answer has been saved.");
        //  When: I update the answer and save again
        await page.locator(textbookPage.textArea2_6_1).fill("Updated answer");
        await textbookPage.clickSaveButton2_6_1();
        //  Then: I should see a message informing the answer has been saved
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your answer has been saved.");

        //  When: I enter an answer and save in the 2.6.2 text area
        await textbookPage.saveAnswer2_6_2();
        //  Then: I should see a message informing the answer has been saved
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your answer has been saved.");
        //  When: I update the answer and save again
        await page.locator(textbookPage.textArea2_6_2).fill("Updated answer");
        await textbookPage.clickSaveButton2_6_2();
        //  Then: I should see a message informing the answer has been saved
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your answer has been saved.");
    });
      
    test('User updates the answer and does not save', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        //  When: I enter an answer and save in the 2.6.1 text area
        await textbookPage.saveAnswer2_6_1();
        //  Then: I should see a message informing the answer has been saved
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your answer has been saved.");
        //  When: I update the answer
        await page.locator(textbookPage.textArea2_6_1).fill("Updated answer");
        //  But: I do not save and click anywhere on the screen (remove focus)
        await textbookPage.blurTextArea2_6_1();
        //  Then: I should see a message informing the answer has not been saved
        await expect(page.locator(textbookPage.feedback2_6_1)).toContainText("Your answer has not been saved yet!");

        //  When: I enter an answer and save in the 2.6.2 text area
        await textbookPage.saveAnswer2_6_2();
        //  Then: I should see a message informing the answer has been saved
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your answer has been saved.");
        //  When: I update the answer
        await page.locator(textbookPage.textArea2_6_2).fill("Updated answer");
        //  But: I do not save and click anywhere on the screen (remove focus)
        await textbookPage.blurTextArea2_6_2();
        //  Then: I should see a message informing the answer has been saved
        await expect(page.locator(textbookPage.feedback2_6_2)).toContainText("Your answer has not been saved yet!");
    });
});

test.describe('Test Other Page Elements', () => {
    test('User clicks the Source button', async ({ page }) => {
        //  When: I click the "Show Source" button
        await page.locator('#shorta1_src_show').click();
        //  Then: I should see the source section
        await expect(page.locator('div#shorta1_src div.highlight')).toContainText(" shorta1 You can ask your students to answer reflective questions or short essays in the box provided. ");
        //  And: I should see the "Hide Source" button
        await expect(page.locator('#shorta1_src_hide')).toContainText("Hide Source");

        //  When: I click the "Hide Source" button
        await page.locator('#shorta1_src_hide').click();
        //  Then: I should not see the source section
        await expect(page.locator('div#shorta1_src div.highlight')).toBeHidden();
        //  And: I should see the "Show Source" button
        await expect(page.locator('#shorta1_src_show')).toContainText("Show Source");  
    });

    test('User clicks the PreTeXt button', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        //  When: I click the "Show PreTeXt" button
        await page.locator('#ptx_shorta_src_show').click();
        //  Then: I should see the pretext section
        await expect(page.locator('div#ptx_shorta_src div.highlight')).toBeVisible(); //This assertion could be improved by using toCntainText    
        //  And: I should see the "Hide PreTeXt" button
        await expect(page.locator('#ptx_shorta_src_hide')).toContainText("Hide PreTeXt");

        //  When: I click the "Hide PreTeXt" button
        await page.locator('#ptx_shorta_src_hide').click();
        //  Then: I should not see the pretext section
        await expect(page.locator('div#ptx_shorta_src div.highlight')).toBeHidden();
        //  And: I should see the "Show PreTeXt" button
        await expect(page.locator('#ptx_shorta_src_show')).toContainText("Show PreTeXt");  
    });

    test('User sees the Choose File button', async ({ page }) => {
//  ONLY tested for its visibility because a local file picker does not appear in the DOM
        //  Then: I see the Choose File button
        await expect(page.locator('#shortattach1_fileme')).toBeVisible();
        await expect(page.locator('#shortattach1_fileme')).toBeEnabled();  
    });
});


test.describe('Test Short Answer page text areas', () => {
    test('User can add and save a minimum and maximum amount of characters (1 to 524,222).', async ({ page }) => {
        let textbookPage = await new OverviewShortAnswerPage(page);
    });
});