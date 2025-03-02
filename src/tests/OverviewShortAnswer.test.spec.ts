import { LoginPage } from '../pages/loginPage';
import { testData } from '../utils/testData';
import {test,expect } from '@playwright/test';
import { SignUpPage } from '../pages/signupPage';
import { OverviewShortAnswerPage } from '../pages/TextbookPages/OverviewShortAnswerPage';
import { text } from 'node:stream/consumers';



test.beforeEach(async ({ page }) => {
    console.log(`Running ${test.info().title}`);
    await page.goto('/');
    let signUpPage = new SignUpPage(page);
    let textbookPage = new OverviewShortAnswerPage(page);
    await signUpPage.signUpRandomUserForOverview();
    await textbookPage.goToShortAnswerPage();
});

test.describe('Test Short Answer page elements', () => {
    test('When the user enters an answer, the user can save the answer.', async ({ page }) => {
        let textbookPage = await new OverviewShortAnswerPage(page);
    });
});


test.describe('Test Short Answer page text areas', () => {
    test('User can add and save a minimum and maximum amount of characters (1 to 524,222).', async ({ page }) => {
        let textbookPage = await new OverviewShortAnswerPage(page);
    });
});