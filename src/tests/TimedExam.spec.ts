import { LoginPage } from '../pages/loginPage';
import { testData } from '../utils/testData';
import {test,expect } from '@playwright/test';
import { SignUpPage } from '../pages/signupPage';
import { OverviewTimedExamQuestionsPage } from '../pages/TextbookPages/OverviewTimedExamQuestionsPage';

test.beforeEach(async ({ page }) => {
    console.log(`Running ${test.info().title}`);
    await page.goto('/');
    let signUpPage = new SignUpPage(page);
    let textbookPage = new OverviewTimedExamQuestionsPage(page);
    await signUpPage.signUpRandomUserForOverview();
    await textbookPage.goToTimedExamQuestionsPage();

});

test('Clicking Start begins timer', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        const timerElement = page.locator(textbookPage.timerDisplay);
        const initialTime = await timerElement.textContent();
        await page.locator(textbookPage.startButton).click();
        await page.waitForTimeout(5000);
        const newTime = await timerElement.textContent();
        expect(newTime).not.toBe(initialTime);
});

test('Clicking Pause pauses timer', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        const timerElement = page.locator(textbookPage.timerDisplay);
        const initialTime = await timerElement.textContent();
        await page.locator(textbookPage.startButton).click();
        await page.waitForTimeout(5000);
        await page.locator(textbookPage.pauseButton).click();
        const newTime = await timerElement.textContent();
        expect(newTime).not.toBe(initialTime);
});

test('Clicking Resume restarts timer', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        const timerElement = page.locator(textbookPage.timerDisplay);
        await page.locator(textbookPage.startButton).click();
        await page.waitForTimeout(5000);
        const timeAfterStart = await timerElement.textContent();
        await page.locator(textbookPage.pauseButton).click();
        await page.waitForTimeout(5000);
        const timeAfterPause = await timerElement.textContent();
        await page.locator(textbookPage.resumeButton).click();
        await page.waitForTimeout(5000);
        const timeAfterResume = await timerElement.textContent();
        expect(timeAfterResume).not.toBe(timeAfterPause);
});

test('Clicking Show Source opens answer block', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        const sourceAnswerBlock = page.locator(textbookPage.sourceAnswerBlock);
        await page.locator(textbookPage.showSourceButton).click();
        const isSourceAnswerBlockVisibleAfterClick = await sourceAnswerBlock.isVisible();
        expect(isSourceAnswerBlockVisibleAfterClick).toBe(true);
});

test('Clicking Hide Source hides answer block', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        await page.locator(textbookPage.startButton).click();
        await page.locator(textbookPage.showSourceButton).click();
        const sourceAnswerBlock = page.locator(textbookPage.sourceAnswerBlock);
        await page.locator(textbookPage.hideSourceButton).click();
        await expect(sourceAnswerBlock).toBeHidden();
});

test.describe('Exam Question 1 (Under which of these conditions will a sequential search be faster than a binary search?)', () => {

    test('Test correct response (A)', async ({ page }) => {
            let textbookPage = await new OverviewTimedExamQuestionsPage(page);
            await page.locator(textbookPage.startButton).click();
            await page.locator(textbookPage.q1OptionA).click();
            
            let feedbackText = page.locator(textbookPage.q1Feedback);
            //await expect(feedbackText).toContainText('✔️');
            //await expect(feedbackText).toContainText("Only when the search value is the first item in the array, and thus the first value encountered in sequential search, will sequential be faster than binary.");
    })
});
    
        test('Test incorrect response (B)', async ({ page }) => {
            let textbookPage = await new OverviewTimedExamQuestionsPage(page);
            await page.locator(textbookPage.startButton).click();
            await page.locator(textbookPage.q1OptionB).click();
    
            let feedbackText = await page.locator(textbookPage.q1Feedback);
            //await expect(feedbackText).toContainText('✖️');
            //await expect(feedbackText).toContainText('In this case a sequential search will have to check every element before finding the correct one, whereas a binary search will not.');
    
        });
        
        test('Test incorrect response (C)', async ({ page }) => {
            let textbookPage = await new OverviewTimedExamQuestionsPage(page);
            await page.locator(textbookPage.startButton).click();
            await page.locator(textbookPage.q1OptionC).click();
    
            let feedbackText = await page.locator(textbookPage.q1Feedback);
            //await expect(feedbackText).toContainText('✖️');
            //await expect(feedbackText).toContainText('Results will differ depending on the exact location of the element, but Binary Search will still find the element faster while Sequential will have to check more elements.');
    
        });
    
        test('Test incorrect response (D)', async ({ page }) => {
            let textbookPage = new OverviewTimedExamQuestionsPage(page);
            await page.locator(textbookPage.startButton).click();
            await page.locator(textbookPage.q1OptionD).click();
    
            let feedbackText = await page.locator(textbookPage.q1Feedback);
            //await expect(feedbackText).toContainText('✖️');
            //await expect(feedbackText).toContainText('If the search value is not in the array, a sequential search will have to check every item in the array before failing, a binary search will be faster.');
        });

        test('Test incorrect response (E)', async ({ page }) => {
                let textbookPage = new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.q1OptionE).click();
        
                let feedbackText = await page.locator(textbookPage.q1Feedback);
                //await expect(feedbackText).toContainText('✖️');
                //await expect(feedbackText).toContainText('When the search value is the first element, Sequential will always be faster, as it will only need to check one element.');
        });

test.describe('Exam question 2 (Click on the correct cells.)', () => {

        test('Click correct cells', async ({ page }) => {
                let textbookPage = await new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.correctCell1).click();
                await page.locator(textbookPage.correctCell2).click();
                await page.locator(textbookPage.correctCell3).click();
                await page.locator(textbookPage.correctCell4).click();
        })
});

test.describe('Exam question 3 (This is a drag n drop question.)', () => {
        test('Drag and Drop', async ({ page }) => {
                let textbookPage = await new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.q3DragToAnswerABlock).dragTo(page.locator(textbookPage.q3AnswerADrop));
                await page.locator(textbookPage.q3DragToAnswerBBlock).dragTo(page.locator(textbookPage.q3AnswerBDrop));
                await page.locator(textbookPage.q3DragToAnswerCBlock).dragTo(page.locator(textbookPage.q3AnswerCDrop));
        })
});

test.describe('Exam question 4 (Fill in the blanks to make the following sentence: “The red car drove away”)', () => {
});

test.describe('Exam question 5 (Put the blocks in order to describe a morning routine.)', () => {

        test('Drag n Drop morning routine', async ({ page }) => {
                let textbookPage = await new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.q5GetUpBlock).dragTo(page.locator(textbookPage.q5AnswerRegion));
                await page.locator(textbookPage.q5EatBreakfastBlock).dragTo(page.locator(textbookPage.q5AnswerRegion));
                await page.locator(textbookPage.q5BrushYourTeethBlock).dragTo(page.locator(textbookPage.q5AnswerRegion));
        })
});

test.describe('Exam question 6 (Fix this code so it passes all of the unit tests.)', () => {
});

test.describe('Exam question 7 (Write a program that prints "hello world" two times. Note that although this is an actex the code should show.)', () => {
});