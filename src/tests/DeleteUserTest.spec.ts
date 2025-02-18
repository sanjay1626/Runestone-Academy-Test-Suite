import { SignUpPage } from '../pages/signupPage';
import { LoginPage } from '../pages/loginPage';
import { UserProfilePage } from '../pages/UserProfilePage';
import {test,expect } from '@playwright/test';
import { User } from '../data/user';

test.describe('Delete User Test', () => {

    test('Clicking the delete button should delete the user account', async ({ page }) => {
      // Generate a random user
      let user = new User;
      user = user.getRandomUserWithName("July", "Summer");
      
      // Go to the sign up page
      const signupPage = new SignUpPage(page);
      await signupPage.navigateToSignupPage();
      
      // Fill out the sign up form and click the sign up button
      await signupPage.completeSignUpForm(user);
      
      // Go to the user profile page
      await page.goto('/runestone/default/user/profile')

      // Fill out the profile form

      // Delete the user using the new delete user method

      /* Create/use a `LoginPage` object and try to log in using the `user.username` and `user.password` from the user object 
       And verify that the invalid login message displays */
       // assertion - await expect



});