import { Page, expect } from '@playwright/test';
// import {generateUniqueUsername} from '../utils/testRandom';
import { BasePage } from './BasePage';

export class UserProfilePage extends BasePage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }
}