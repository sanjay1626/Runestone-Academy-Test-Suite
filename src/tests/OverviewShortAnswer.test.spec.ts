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

test.describe('Test Short Answer page elements', () => {
    test('User enters and saves an answer', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        //  When: I enter an answer in the 2.6.1 text area
        await textbookPage.fillTextArea2_6_1();
        //  And: I save the answer
        await textbookPage.clickSaveButton2_6_1();
        //  Then: The answer should be saved
        await expect(page.locator("div#shorta1_feedback")).toContainText("Your answer has been saved.");
        
        //  When: I enter an answer in the 2.6.2 text area
        await textbookPage.fillTextArea2_6_2();
        //  And: I save the answer
        await textbookPage.clickSaveButton2_6_2();
        //  Then: The answer should be saved
        await expect(page.locator("div#shortattach1_feedback")).toContainText("Your answer has been saved.");
    });

    test('User enters an answer but does not save it', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        //  When: I enter an answer in the 2.6.1 text area
        await textbookPage.fillTextArea2_6_1();
        //  But: I do not click the save button and remove the focus
        await page.locator('#shorta1_solution').blur();
        //  Then: I should see an alert message informing that the answer has not been saved
        await expect(page.locator("div#shorta1_feedback")).toContainText("Your answer has not been saved yet!");
        
        //  When: I enter an answer in the 2.6.2 text area
        await textbookPage.fillTextArea2_6_2();
        //  But: I do not click the save button and remove the focus
        await page.locator('#shortattach1_solution').blur();
        //  Then: I should see an alert message informing that the answer has not been saved
        await expect(page.locator("div#shortattach1_feedback")).toContainText("Your answer has not been saved yet!");
    });

    test('User leaves the page after saving an entry and returns', async ({ page }) => {
        let textbookPage = new OverviewShortAnswerPage(page);
        let loginPage = new LoginPage(page);
        //  When: I enter an answer in the 2.6.1 text area
        await textbookPage.fillTextArea2_6_1();
        //  And: I save the answer
        await textbookPage.clickSaveButton2_6_1();
        //  Then : I see the save confirmation message
        await expect(page.locator("div#shorta1_feedback")).toContainText("Your answer has been saved.");
        //  When: I enter an answer in the 2.6.1 text area
        await textbookPage.fillTextArea2_6_2();
        //  And: I save the answer
        await textbookPage.clickSaveButton2_6_2();
        //  Then: I see the save confirmation message
        await expect(page.locator("div#shortattach1_feedback")).toContainText("Your answer has been saved.");

        //  When: I leave the 2.6 Short Answer page
        await loginPage.navigateToLogin();
        //  And: I return to the 2.6 Short Answer page
        await textbookPage.goToShortAnswerPage();
        //  Then: I should see a message informing the answer has been saved for 2.6.1 and 2.6.2
        await expect(page.locator("div#shorta1_feedback")).toContainText("Your current saved answer is shown above.");
        await expect(page.locator("div#shortattach1_feedback")).toContainText("Your current saved answer is shown above.");
    });
      
      //  User saves an answer and update it

      //   User updates the answer without saving


});


test.describe('Test Short Answer page text areas', () => {
    test('User can add and save a minimum and maximum amount of characters (1 to 524,222).', async ({ page }) => {
        let textbookPage = await new OverviewShortAnswerPage(page);
    });
});