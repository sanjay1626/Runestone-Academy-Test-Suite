import { LoginPage } from '../pages/loginPage';
import { testData } from '../utils/testData';
import {test,expect } from '@playwright/test';
import { SignUpPage } from '../pages/signupPage';
import { OverviewShortAnswer } from '../pages/TextbookPages/OverviewShortAnswer';



// fix below for the short answer test

test.beforeEach(async ({ page }) => {
    console.log(`Running ${test.info().title}`);
    await page.goto('/');
    let signUpPage = new SignUpPage(page);
    let overviewShortAnswer = new OverviewShortAnswer(page);
    await signUpPage.signUpRandomUserForOverview();
    await overviewShortAnswer.goToMultipleChoicePage();  // FIX THIS: go to Short Answer page
//    await page.goto('/ns/books/published/overview/Assessments/multiplechoice.html');
});

// test.describe('Test Question 1 (What programming language does this site help you to learn?)', () => {
    
//     test('Test correct response (Python)', async ({ page }) => {
//         let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
//         await textbookPage.q1SelectPythonOption();
        
//         let feedbackText = page.locator(textbookPage.q1Feedback);
//         await expect(feedbackText).toContainText('✔️');
//         await expect(feedbackText).toContainText("Yes, Python is a great language to learn, whether you are a beginner or an experienced programmer. The correct answer is designated by using a plus sign before the answer.");
//     });
});