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

test('Clicking Start begins timer and displays warning', async ({ page }) => {
        const textbookPage = new OverviewTimedExamQuestionsPage(page);
        // Get the initial time
        const initialTime = await textbookPage.getInitialTime();
        // Click the start button
        await textbookPage.clickStartButton();
        // Wait for a few seconds to allow timer change
        await page.waitForTimeout(5000);
        // Get the new time and verify it has changed
        const newTime = await textbookPage.getNewTime();
        expect(newTime).not.toBe(initialTime);
        // Verify the warning block is visible
        const isExamWarningBlockVisible = await textbookPage.isExamWarningVisible();
        expect(isExamWarningBlockVisible).toBe(true);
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

//test('Clicking "Flag Question" changes number color', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        await page.locator(textbookPage.startButton).click();
        await page.locator(textbookPage.flagQuestionButton).click();
        await page.waitForTimeout(500);
        // Ensure the initial color of the page number button is the default (let's assume it's white initially)
        const initialColor = await textbookPage.page1Button.evaluate((el) => {
        return window.getComputedStyle(el).getPropertyValue('rgb(255, 140, 0)');
        //expect(initialColor).toBe('rgb(255, 255, 255)'); /// Assuming the default is white (you can change this if necessary)
        /// Check if the color of the page number button changes
        //const changedColor = await textbookPage.page1Button.evaluate((el) => {
        //return window.getComputedStyle(el).getPropertyValue('Orange');
        /// Assert that the page number button color has changed
        expect(changedColor).not.toBe(initialColor); /// The color should be different after the flag button is clicked
        })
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

        //test('Clicking "Reset" puts draggable elements back in original position', async ({ page }) => {
                let textbookPage = await new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                const originalPosition = await page.locator(textbookPage.q3AnswerStartPosition).boundingBox();
                await page.locator(textbookPage.q3DragToAnswerABlock).dragTo(page.locator(textbookPage.q3AnswerADrop));
                await page.locator(textbookPage.q3DragToAnswerBBlock).dragTo(page.locator(textbookPage.q3AnswerBDrop));
                await page.locator(textbookPage.q3DragToAnswerCBlock).dragTo(page.locator(textbookPage.q3AnswerCDrop));
                await page.waitForTimeout(1000);
                await page.locator(textbookPage.q3ResetButton).click();
                const resetPosition = await page.locator(textbookPage.q3AnswerStartPosition).boundingBox();
                //expect(resetPosition?.x).toBeCloseTo(originalPosition.x, 1);
                //expect(resetPosition?.y).toBeCloseTo(originalPosition.y, 1);
        });

test.describe('Exam question 4 (Fill in the blanks to make the following sentence: “The red car drove away”)', () => {
        test('Fill the blanks', async ({ page }) => {
                let textbookPage = await new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.q4TextField1).click();
                await page.locator(textbookPage.q4TextField1).fill('red');
                await page.locator(textbookPage.q4TextField2).click();
                await page.locator(textbookPage.q4TextField2).fill('away');
                const q4TextField1 = await page.locator(textbookPage.q4TextField1).inputValue();
                const q4TextField2 = await page.locator(textbookPage.q4TextField2).inputValue();
                expect(q4TextField1).toBe('red');
                expect(q4TextField2).toBe('away');
        })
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
//////////////////// How to interact with the 'code region'
//test.describe('Exam question 6 (Fix this code so it passes all of the unit tests.)', () => {
        test('Fix code', async ({ page }) => {
                let textbookPage = await new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.q6CodeBlockLine3).textContent('return a + b')
                await page.locator(textbookPage.q6runButton).click();
                await page.waitForTimeout(1000);
                //await page.locator(textbookPage.q6TimeStamp).toBe(??);
        })
});
//////////////////// How to interact with the 'code region'
//test.describe('Exam question 7 (Write a program that prints "hello world" two times. Note that although this is an actex the code should show.)', () => {
        test('Write "hello world" twice', async ({ page }) => {
                let textbookPage = await new OverviewTimedExamQuestionsPage(page);
                await page.locator(textbookPage.startButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.nextButton).click();
                await page.locator(textbookPage.q7CodeBlockLine2).click();
                await page.locator(textbookPage.q7CodeBlockLine2).textContent('print("hello world")');
                await page.locator(textbookPage.q7runButton).click();
                await page.waitForTimeout(1000);
                //await page.locator(textbookPage.q6TimeStamp).toBe(??);

        })
});

//test('Clicking "Mark as Complete" button changes to "Completed! Well Done" with a check mark', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        // Ensure the initial text of the button is "Mark as Completed"
        const initialText = await page.locator(textbookPage.markAsCompletedButton).textContent();
        expect(initialText).toBe('Mark as Completed');
        await page.locator(textbookPage.markAsCompletedButton).click();
        await page.waitForTimeout(1000);
        // Check if the button's text has changed to "Well Done!"
        const changedText = await page.locator(textbookPage.markAsCompletedButton).textContent();
        expect(changedText).toBe('Completed. Well Done!');
        //expect (textbookPage.completionCheckMark).
});

test('Clicking "Previous Section" takes user to 2.6 Short Answer', async ({ page }) => {
        let textbookPage = await new OverviewTimedExamQuestionsPage(page);
        await page.locator(textbookPage.previousSectionButton).click();
        await page.waitForTimeout(5000);
        await this.page.goto('/ns/books/published/overview/Assessments/shortanswer.html');
    await expect(this.page.locator(this.headingText)).toContainText('Short Answer');
    await expect(this.page.locator(this.sectionNumber)).toContainText('2.6');
});