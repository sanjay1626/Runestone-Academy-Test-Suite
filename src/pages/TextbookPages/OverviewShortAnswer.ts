import { Page, expect } from '@playwright/test';
import { TextbookPage } from '../textbookPage';

export class OverviewShortAnswer extends TextbookPage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  
}