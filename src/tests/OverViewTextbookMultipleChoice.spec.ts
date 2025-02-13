import { LoginPage } from '../pages/loginPage';
import { testData } from '../utils/testData';
import {test,expect } from '@playwright/test';
import { SignUpPage } from '../pages/signupPage';
import { OverviewTextbookMultipleChoicePage } from '../pages/TextbookPages/OverviewTextbookMultipleChoicePage';

test.beforeEach(async ({ page }) => {
    console.log(`Running ${test.info().title}`);
    await page.goto('/');
    let signUpPage = new SignUpPage(page);
    let textbookPage = new OverviewTextbookMultipleChoicePage(page);
    await signUpPage.signUpRandomUserForOverview();
    await textbookPage.goToMultipleChoicePage();
//    await page.goto('/ns/books/published/overview/Assessments/multiplechoice.html');
});

test.describe('Test Question 1 (What programming language does this site help you to learn?)', () => {
    
    test('Test correct response (Python)', async ({ page }) => {
        let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
        await textbookPage.q1SelectPythonOption();
        
        let feedbackText = page.locator(textbookPage.q1Feedback);
        await expect(feedbackText).toContainText('✔️');
        await expect(feedbackText).toContainText("Yes, Python is a great language to learn, whether you are a beginner or an experienced programmer. The correct answer is designated by using a plus sign before the answer.");
    })

    test('Test incorrect response (Java)', async ({ page }) => {
        let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
        await textbookPage.q1SelectJavaOption();

        let feedbackText = await page.locator(textbookPage.q1Feedback);
        await expect(feedbackText).toContainText('✖️');
        await expect(feedbackText).toContainText('Java is a good object oriented language but it has some details that make it hard for the beginner.');

    })
    
    test('Test incorrect response (C)', async ({ page }) => {
        let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
        await textbookPage.q1SelectCOption();

        let feedbackText = await page.locator(textbookPage.q1Feedback);
        await expect(feedbackText).toContainText('✖️');
        await expect(feedbackText).toContainText('C is an imperative programming language that has been around for a long time, but it is not the one that we use.');

    })    

    test('Test incorrect response (ML)', async ({ page }) => {
        let textbookPage = new OverviewTextbookMultipleChoicePage(page);
        await textbookPage.q1SelectMLOption();

        let feedbackText = await page.locator(textbookPage.q1Feedback);
        await expect(feedbackText).toContainText('✖️');
        await expect(feedbackText).toContainText('No, ML is a functional programming language. You can use Python to write functional programs as well.');

    })        
})

test.describe('Test Question 2 (What does the following code print when x has been set to 187?)', () => {
    
    test('Test correct response (Positive)', async ({ page }) => {
        let textbookPage = new OverviewTextbookMultipleChoicePage(page);
        await textbookPage.q2SelectPositive();
        
        let feedbackText = await page.locator(textbookPage.q2Feedback);
        await expect(feedbackText).toContainText('✔️');
        await expect(feedbackText).toContainText("The first condition is false and x is not equal to zero so the else will execute.");
    })

    test('Test incorrect response (Negative)', async ({ page }) => {
        let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
        await textbookPage.q2SelectNegative();
        
        let feedbackText = await page.locator(textbookPage.q2Feedback);
        await expect(feedbackText).toContainText('✖️');
        await expect(feedbackText).toContainText("This will only print if x has been set to a number less than zero. Has it?");
    })
})