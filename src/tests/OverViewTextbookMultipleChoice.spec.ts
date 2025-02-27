import { expect, test } from '@playwright/test';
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

        test('User clicks Compare Me for question1_1', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Select Option A
            await textbookPage.q1SelectPythonOption(); // This clicks the "Check Me" button

            // Wait for feedback to be visible after clicking "Check Me"
            await expect(page.locator(textbookPage.q1Feedback)).toBeVisible();

            // Wait for "Compare Me" button to be visible
            const compareMeButton = page.locator(textbookPage.q1CompareMeButton);
            await compareMeButton.waitFor({ state: 'visible', timeout: 50000 });  // Adjust timeout if needed
            await expect(compareMeButton).toBeEnabled();

            // Now click "Compare Me"
            await compareMeButton.click();

            // Wait for feedback dialog to be visible after clicking "Compare Me"
            await expect(page.locator(textbookPage.q1Feedback)).toBeVisible();
        });
    

        test('User clicks Show Source for question1_1', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const showSourceButton = page.locator(textbookPage.q1ShowSourceButton);
            await showSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(showSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await showSourceButton.click();

        })
        
        test('User clicks Hide Source for question1_1', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const hideSourceButton = page.locator(textbookPage.q1HideSourceButton);
            await hideSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(hideSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await hideSourceButton.click();
            
        
        });
    });    
    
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

        test('Test incorrect response (Zero)', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q2SelectZero();
            
            let feedbackText = await page.locator(textbookPage.q2Feedback);
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText("This will only print if x has been set to 0. Has it?");

        })

        test('User clicks Compare Me for qce_1_form', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Select Option A
            await textbookPage.q2SelectPositive(); // This clicks the "Check Me" button

            // Wait for feedback to be visible after clicking "Check Me"
            await expect(page.locator(textbookPage.q1Feedback)).toBeVisible();

            // Wait for "Compare Me" button to be visible
            const compareMeButton = page.locator(textbookPage.q2CompareMeButton);
            await compareMeButton.waitFor({ state: 'visible', timeout: 50000 });  // Adjust timeout if needed
            await expect(compareMeButton).toBeEnabled();

            // Now click "Compare Me"
            await compareMeButton.click();

            // Wait for feedback dialog to be visible after clicking "Compare Me"
            await expect(page.locator(textbookPage.q2Feedback)).toBeVisible();
        });
    

        test('User clicks Show Source for qce_1_form', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const showSourceButton = page.locator(textbookPage.q2ShowSourceButton);
            await showSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(showSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await showSourceButton.click();

        })
        
        test('User clicks Hide Source for qce_1_form', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const hideSourceButton = page.locator(textbookPage.q2HideSourceButton);
            await hideSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(hideSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await hideSourceButton.click();
            
        
        });
    });    
    
    test.describe('Test Question 3 (Which of the following code draws this picture?)', () => {


    
        test('User selects the correct answer (C. North west quadrant) and sees confirmation', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q3SelectOptionC(); // Assuming this is how the correct answer is selected
    
            let feedbackText = await page.locator(textbookPage.q3Feedback);
            await expect(feedbackText).toContainText('✔️');
            await expect(feedbackText).toContainText("This code will draw a rectangle in the north west quadrant.");
        })
    
        test('User selects the incorrect answer (A. South west quadrant) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q3SelectOptionA();
    
            let feedbackText = await page.locator(textbookPage.q3Feedback);
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText("This code will draw a rectangle in the south west quadrant.");
        })
    
        test('User selects the incorrect answer (B. North east quadrant) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q3SelectOptionB();
    
            let feedbackText = await page.locator(textbookPage.q3Feedback);
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText("This code will draw a rectangle in the north east quadrant.");
        })
    
        test('User selects the incorrect answer (D. South east quadrant) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q3SelectOptionD();
    
            let feedbackText = await page.locator(textbookPage.q3Feedback);
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText("This code will draw a rectangle in the south east quadrant.");
        })
    

        test('User clicks Compare Me for over_turtle_which_draws_pict_mcq', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Select Option A
            await textbookPage.q3SelectOptionA(); // This clicks the "Check Me" button

            // Wait for feedback to be visible after clicking "Check Me"
            await expect(page.locator(textbookPage.q3Feedback)).toBeVisible();

            // Wait for "Compare Me" button to be visible
            const compareMeButton = page.locator(textbookPage.q3CompareMeButton);
            await compareMeButton.waitFor({ state: 'visible', timeout: 50000 });  // Adjust timeout if needed
            await expect(compareMeButton).toBeEnabled();

            // Now click "Compare Me"
            await compareMeButton.click();

            // Wait for feedback dialog to be visible after clicking "Compare Me"
            await expect(page.locator(textbookPage.q3Feedback)).toBeVisible();
        });
    
        test('User clicks Show Source for over_turtle_which_draws_pict_mcq', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const showSourceButton = page.locator(textbookPage.q3ShowSourceButton);
            await showSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(showSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await showSourceButton.click();

        })
        
        test('User clicks Hide Source for over_turtle_which_draws_pict_mcq', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const hideSourceButton = page.locator(textbookPage.q3HideSourceButton);
            await hideSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(hideSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await hideSourceButton.click();
            
        
        });
    });

    
    test.describe('Test Question 4 (Which of the following code is correct?)', () => {

        test('User selects the incorrect answer (A. This code should use self.first and self.last in the __str__ method) and sees confirmation', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q4SelectOptionA(); // Select incorrect option A
    
            let feedbackText = await page.locator(textbookPage.q4Feedback);
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText("This code should use self.first and self.last in the __str__ method");
        });
    
        test('User selects the correct answer (B. The code is correct) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q4SelectOptionB(); // Select correct option B
        
            let feedbackText = await page.locator(textbookPage.q4Feedback);
            
            // Expect the feedback to contain '✔️' and the correct text message
            await expect(feedbackText).toContainText('✔️');
            await expect(feedbackText).toContainText("This code is correct.");
        });
    
        test('User selects the incorrect answer (C. Missing self on __str__ and initials methods) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q4SelectOptionC(); // Select option C
        
            let feedbackText = await page.locator(textbookPage.q4Feedback);
        
            // Check that the feedback contains the emoji '✖️' and the full message.
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText("This code is missing the self on the __str__ and initials methods");
        });
        
        test('User selects the incorrect answer (D. None of them) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q4SelectOptionD(); // Select option D
        
            let feedbackText = await page.locator(textbookPage.q4Feedback);
        
            // Check that the feedback contains the emoji '✖️' and the message.
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText("One of them is correct");
        });
        test('User clicks Compare Me for over_class_mcq_correct_person_def_code_block', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q4SelectOptionA(); // Select Option A
    
            // Wait for feedback to be visible after clicking "Check Me"
            await expect(page.locator(textbookPage.q4Feedback)).toBeVisible();
    
            const compareMeButton = page.locator(textbookPage.q4CompareMeButton);
            await compareMeButton.waitFor({ state: 'visible', timeout: 50000 });
            await expect(compareMeButton).toBeEnabled();
    
            // Now click "Compare Me"
            await compareMeButton.click();
    
            // Wait for feedback dialog to be visible after clicking "Compare Me"
            await expect(page.locator(textbookPage.q4Feedback)).toBeVisible();
        });
    
        test('User clicks Show Source for over_class_mcq_correct_person_def_code_block', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            const showSourceButton = page.locator(textbookPage.q4ShowSourceButton);
            await showSourceButton.waitFor({ state: 'visible', timeout: 50000 });
            await expect(showSourceButton).toBeEnabled();
            await showSourceButton.click();
        });
    
        test('User clicks Hide Source for over_class_mcq_correct_person_def_code_block', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            const hideSourceButton = page.locator(textbookPage.q4HideSourceButton);
            await hideSourceButton.waitFor({ state: 'visible', timeout: 50000 });
            await expect(hideSourceButton).toBeEnabled();
            await hideSourceButton.click();
        });
    });
    

    test.describe('Test Question 5 (Which colors might be found in a rainbow?)', () => {

        test('User selects the correct answers (Red and Yellow and Green) and sees confirmation', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q5SelectOptionA(); // Select Red
            await textbookPage.q5SelectOptionB(); // Select Yellow
            await textbookPage.q5SelectOptionD(); // Select Green
            let feedbackText = await page.locator(textbookPage.q5Feedback);
            await expect(feedbackText).toContainText('✔️');
            await expect(feedbackText).toContainText('A. Red is definitely one of the colors.');
            await expect(feedbackText).toContainText('B. Yes, yellow is correct.');
            await expect(feedbackText).toContainText('D. Yes, green is one of the colors.');
        });
    
        test('User selects the incorrect answer (Black) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q5SelectOptionC(); // Select Black
            let feedbackText = await page.locator(textbookPage.q5Feedback);
            await expect(feedbackText).toContainText('✖️ You gave 1 answer and got 0 correct of 3 needed.');
            await expect(feedbackText).toContainText('C. Remember the acronym... ROY G BIV B stands for blue');
        });
    
        test('User selects the incorrect answer (Green) and sees confirmation', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q5SelectOptionD(); // Select Green
            let feedbackText = await page.locator(textbookPage.q5Feedback);
            await expect(feedbackText).toContainText('✖️ You gave 1 answer and got 1 correct of 3 needed.');
            await expect(feedbackText).toContainText('D. Yes, green is one of the colors');
        });
    
        test('User selects the incorrect answer (Black) and the correct answer (Yellow) and sees partial feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q5SelectOptionC(); // Select Black
            await textbookPage.q5SelectOptionB(); // Select Yellow
            let feedbackText = await page.locator(textbookPage.q5Feedback);
            await expect(feedbackText).toContainText('✖️ C. Remember the acronym... ROY G BIV B stands for blue');
            await expect(feedbackText).toContainText('B. Yes, yellow is correct');
        });
    
    
    
        test('User clicks Compare Me for question1_2', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Select Option A
            await textbookPage.q5SelectOptionA(); // This clicks the "Check Me" button

            // Wait for feedback to be visible after clicking "Check Me"
            await expect(page.locator(textbookPage.q5Feedback)).toBeVisible();

            // Wait for "Compare Me" button to be visible
            const compareMeButton = page.locator(textbookPage.q5CompareMeButton);
            await compareMeButton.waitFor({ state: 'visible', timeout: 50000 });  // Adjust timeout if needed
            await expect(compareMeButton).toBeEnabled();

            // Now click "Compare Me"
            await compareMeButton.click();

            // Wait for feedback dialog to be visible after clicking "Compare Me"
            await expect(page.locator(textbookPage.q5Feedback)).toBeVisible();
        });
    
        test('User clicks Show Source for question1_2', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const showSourceButton = page.locator(textbookPage.q5ShowSourceButton);
            await showSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(showSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await showSourceButton.click();

        })
        
        test('User clicks Hide Source for question1_2', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const hideSourceButton = page.locator(textbookPage.q5HideSourceButton);
            await hideSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(hideSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await hideSourceButton.click();
            
        
        });
    })

    test.describe('Test Question 6 (What numbers are less than 3?)', () => {

        test('Verify the text of the sixth question is correct', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            let questionText = await page.locator(textbookPage.q6Feedback);
            await expect(questionText).toContainText('What numbers are less than 3?');
        })
    
        test('User selects the correct answers (0, 1, 2) and sees confirmation', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q6SelectZero();
            await textbookPage.q6SelectOne();
            await textbookPage.q6SelectTwo();
            let feedbackText = await page.locator(textbookPage.q6Feedback);
            await expect(feedbackText).toContainText('✔️');
            await expect(feedbackText).toContainText('Correct.');
        })
    
        test('User selects the incorrect answer (3) and sees feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q6SelectThree();
            let feedbackText = await page.locator(textbookPage.q6Feedback);
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText('Incorrect.');
        })
    
        test('User selects a mix of correct (0, 1) and incorrect (3) answers and sees partial feedback', async ({ page }) => {
            let textbookPage = await new OverviewTextbookMultipleChoicePage(page);
            await textbookPage.q6SelectZero();
            await textbookPage.q6SelectOne();
            await textbookPage.q6SelectThree();
            let feedbackText = await page.locator(textbookPage.q6Feedback);
            await expect(feedbackText).toContainText('✖️');
            await expect(feedbackText).toContainText('Correct.');
            await expect(feedbackText).toContainText('Incorrect.');
        })
    
        test('User clicks Compare Me for mchoice_random', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Select Option A
            await textbookPage.q5SelectOptionA(); // This clicks the "Check Me" button

            // Wait for feedback to be visible after clicking "Check Me"
            await expect(page.locator(textbookPage.q5Feedback)).toBeVisible();

            // Wait for "Compare Me" button to be visible
            const compareMeButton = page.locator(textbookPage.q5CompareMeButton);
            await compareMeButton.waitFor({ state: 'visible', timeout: 50000 });  // Adjust timeout if needed
            await expect(compareMeButton).toBeEnabled();

            // Now click "Compare Me"
            await compareMeButton.click();

            // Wait for feedback dialog to be visible after clicking "Compare Me"
            await expect(page.locator(textbookPage.q5Feedback)).toBeVisible();
        });
    
        test('User clicks Show Source for mchoice_random', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const showSourceButton = page.locator(textbookPage.q5ShowSourceButton);
            await showSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(showSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await showSourceButton.click();

        })
        
        test('User clicks Hide Source for mchoice_random', async ({ page }) => {
            let textbookPage = new OverviewTextbookMultipleChoicePage(page);
            // Wait for "Show Source" button to be visible and enabled
            const hideSourceButton = page.locator(textbookPage.q5HideSourceButton);
            await hideSourceButton.waitFor({ state: 'visible', timeout: 50000 });  // Ensure button is visible
            await expect(hideSourceButton).toBeEnabled();  // Ensure button is enabled
            // Click the "Show Source" button
            await hideSourceButton.click();
            
        
        });

    });