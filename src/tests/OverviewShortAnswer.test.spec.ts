import { LoginPage } from '../pages/loginPage';
import { testData } from '../utils/testData';
import {test,expect } from '@playwright/test';
import { SignUpPage } from '../pages/signupPage';
import { OverviewShortAnswerPage } from '../pages/TextbookPages/OverviewShortAnswerPage';
import { text } from 'node:stream/consumers';



test.beforeEach(async ({ page }) => {
    console.log(`Running ${test.info().title}`);
    //  Given: I log in and go to the Overview Short Answer page
    await page.goto('/');
    let signUpPage = new SignUpPage(page);
    let textbookPage = new OverviewShortAnswerPage(page);
    await signUpPage.signUpRandomUserForOverview();
    await textbookPage.goToShortAnswerPage();
});

test.describe('Test Short Answer page elements', () => {
    test('When the user enters an answer, the user can save the answer.', async ({ page }) => {
        //  fill text, remove focus, confirm alert-danger feedback, 
        // click save, confirm alert-success
        // get out of the page, confirm saved message 
        // repeat this for the second text area
        // change the test name to validate save button?
        
        
        
        let textbookPage = await new OverviewShortAnswerPage(page);
        //  When: I enter an answer in the shorta1 text area
        await page.locator('#shorta1_solution').fill("Test input");
        //  And: I save the answer
        await page.locator('.btn-success').nth(0).click();
        //  Then: The answer should be saved
        await expect(page.locator("div#shorta1_feedback")).toContainText("Your answer has been saved.");
    });
});


test.describe('Test Short Answer page text areas', () => {
    test('User can add and save a minimum and maximum amount of characters (1 to 524,222).', async ({ page }) => {
        let textbookPage = await new OverviewShortAnswerPage(page);
    });
});