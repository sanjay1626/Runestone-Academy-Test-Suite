import { test, expect } from '@playwright/test';
import { testData } from '../utils/testData';
import { LoginPage } from '../pages/loginPage';
import { CourseBuildPage } from '../pages/courseBuild';
import { generateUniqueCourseName } from '../utils/testRandom';
import { Course } from '../data/course';

// Given - The User-instructor is on the Admin Dashboard Navigation page
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.login(
    testData.professorTorres.username,
    testData.professorTorres.password);
    await expect(loginPage.page).toHaveURL("/ns/course/index");
    await page.click('#v-pills-profile-tab');
    await page.waitForTimeout(2000);
    await page.waitForLoadState('domcontentloaded');
    await page.waitForSelector('button.list-group-item[type="submit"]');
    const newCourseButton = page.locator('button.list-group-item[type="submit"]');
    await expect(newCourseButton).toHaveText('New Course');
    await page.click('button.list-group-item[type="submit"]');
   

  });

  //When - The user/instructor clicks on the “New Course”

test('should create a new course', async ({ page }) => {
    const courseBuildPage = new CourseBuildPage(page);
    let newCourse = new Course();
    newCourse = newCourse.getRandomCourseName();

    // Step 1: Set institution
    await courseBuildPage.setInstitution('TripleTen');
    await expect(page.locator('#institution')).toHaveValue('TripleTen');

    // Step 2: Set state
    await courseBuildPage.setState('CA');
    await expect(page.locator('#state')).toHaveValue('CA');

    // Step 3: Set course level
    await courseBuildPage.setCourseLevel('Graduate');
    await expect(page.locator('#courselevel')).toHaveValue('Graduate');

    // Step 4: Set course type
    await courseBuildPage.setCourseType();
    await expect(page.locator('input[name="coursetype"][value="overview"]')).toBeChecked();
  
    // Step 4
    // Generate a random string (you can adjust the length if needed)
  const randomString = Math.random().toString(36).substring(2, 10); // Generates a random string of length 8
  // Combine it with a fixed part of the name
  const courseName = `ProfessorElia_overview${randomString}`;
    await page.locator('#projectname').fill(courseName);
    await expect(page.locator('#projectname')).toHaveValue(courseName);
  
    // Step 5
    await page.locator('#allowpairs').click();
    await expect(page.locator('#allowpairs')).toBeChecked();

    // Step 7: Set start date
    // Skipping for now as this will need to be set dynamically if at all;
    // Defaults to today's date
    //await courseBuildPage.setStartDate('1735603200000'); // for 12/31/2024
    //await expect(page.locator('#startdate')).toHaveValue('12/31/2024');

    // Submit form
    await courseBuildPage.submitForm();

    // Verify success message
    await expect(page.getByText("Congratulations")).toBeVisible();

    // Navigate to the administration dashboard
    await page.locator('.glyphicon.glyphicon-user').click();
    await page.locator('a[href="/runestone/admin/index"]').click();
    await expect(page).toHaveURL('/runestone/admin/admin');
  });
  