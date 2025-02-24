import { SignUpPage } from '../pages/signupPage';
import { LoginPage } from '../pages/loginPage';
import { UserProfilePage } from '../pages/UserProfilePage';
import {test,expect } from '@playwright/test';
import { User } from '../data/user';

test.describe('Delete User Test', () => {

    test('Clicking the delete button should delete the user account', async ({ page }) => {
      // Step 1: Gerate a random user
      let user = new User;
      user = user.getRandomUserWithName("July", "Summer");
      
      // Step 2: Go to the sign up page
      const signupPage = new SignUpPage(page);
      await signupPage.navigateToSignupPage();
      
      // Step 3: Fill out the sign up form and click the sign up button
      await signupPage.completeSignUpForm(user);
      
      // Step 4: Go to the user profile page
      await page.goto('/runestone/default/user/profile');

      // Fill out the profile form - prepopulated

      // Step 5: Delete the user
      await page.locator('#delacct').click(); // click the delete checkbox
      const userProfilePage = new UserProfilePage(page);
      await userProfilePage.clickOKOnDialog(); // wait for the dialogue box
      await page.locator('input.btn-primary').click(); // click the delete button

      // Step 6: Confirm the user is deleted and the invalid login message is shown

      /* Create/use a `LoginPage` object and try to log in using the `user.username` and `user.password` from the user object 
       And verify that the invalid login message displays */
    });



});