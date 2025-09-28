import { test, expect } from '@playwright/test';

test.describe('Language Consistency Tests', () => {
  test('Chinese page should only contain Chinese text (no mixed languages)', async ({ page }) => {
    await page.goto('/');
    
    // Get all text content from the page
    const textContent = await page.textContent('body');
    
    // Define patterns for English text that shouldn't appear on Chinese page
    const englishPatterns = [
      /\bServices\b/g,
      /\bCases\b/g,
      /\bContact\b/g,
      /\bQuick Links\b/g,
      /\bLegal\b/g,
      /\bPrivacy Policy\b/g,
      /\bTerms of Service\b/g,
      /\bEmail\b/g,
      /\bLinkedIn\b/g,
      /\bSubmit\b/g,
      /\bName\b/g,
      /\bCompany\b/g,
      /\bMessage\b/g,
    ];
    
    // Check for English patterns in Chinese page
    const foundEnglishText = [];
    for (const pattern of englishPatterns) {
      const matches = textContent?.match(pattern);
      if (matches) {
        foundEnglishText.push(...matches);
      }
    }
    
    if (foundEnglishText.length > 0) {
      console.log('Found English text on Chinese page:', foundEnglishText);
    }
    
    expect(foundEnglishText.length).toBe(0);
  });

  test('English page should only contain English text (no mixed languages)', async ({ page }) => {
    await page.goto('/en');
    
    // Get all text content from the page
    const textContent = await page.textContent('body');
    
    // Define patterns for Chinese text that shouldn't appear on English page
    const chinesePatterns = [
      /[\u4e00-\u9fff]/g, // Chinese characters
      /龙盾/g,
      /服务/g,
      /案例/g,
      /联系/g,
      /隐私政策/g,
      /服务条款/g,
    ];
    
    // Check for Chinese patterns in English page
    const foundChineseText = [];
    for (const pattern of chinesePatterns) {
      const matches = textContent?.match(pattern);
      if (matches) {
        foundChineseText.push(...matches);
      }
    }
    
    if (foundChineseText.length > 0) {
      console.log('Found Chinese text on English page:', foundChineseText);
    }
    
    expect(foundChineseText.length).toBe(0);
  });

  test('Footer Quick Links should be localized', async ({ page }) => {
    // Test Chinese page
    await page.goto('/');
    
    const chineseFooter = page.locator('footer');
    await expect(chineseFooter.getByRole('button', { name: /服务/i })).toBeVisible();
    await expect(chineseFooter.getByRole('button', { name: /案例/i })).toBeVisible();
    await expect(chineseFooter.getByRole('button', { name: /联系/i })).toBeVisible();
    
    // Test English page
    await page.goto('/en');
    
    const englishFooter = page.locator('footer');
    await expect(englishFooter.getByRole('button', { name: /services/i })).toBeVisible();
    await expect(englishFooter.getByRole('button', { name: /cases/i })).toBeVisible();
    await expect(englishFooter.getByRole('button', { name: /contact/i })).toBeVisible();
  });

  test('Contact form labels should be localized', async ({ page }) => {
    // Test Chinese page
    await page.goto('/');
    
    const chineseForm = page.locator('form');
    await expect(chineseForm.getByText('姓名')).toBeVisible();
    await expect(chineseForm.getByText('邮箱')).toBeVisible();
    await expect(chineseForm.getByText('公司')).toBeVisible();
    await expect(chineseForm.getByText('需求简述')).toBeVisible();
    
    // Test English page
    await page.goto('/en');
    
    const englishForm = page.locator('form');
    await expect(englishForm.getByText('Name')).toBeVisible();
    await expect(englishForm.getByText('Email')).toBeVisible();
    await expect(englishForm.getByText('Company')).toBeVisible();
    await expect(englishForm.getByText('Message')).toBeVisible();
  });

  test('Navigation menu should be localized', async ({ page }) => {
    // Test Chinese page
    await page.goto('/');
    
    const chineseNav = page.locator('nav');
    await expect(chineseNav.getByRole('link', { name: /服务/i })).toBeVisible();
    await expect(chineseNav.getByRole('link', { name: /案例/i })).toBeVisible();
    await expect(chineseNav.getByRole('link', { name: /联系/i })).toBeVisible();
    
    // Test English page
    await page.goto('/en');
    
    const englishNav = page.locator('nav');
    await expect(englishNav.getByRole('link', { name: /services/i })).toBeVisible();
    await expect(englishNav.getByRole('link', { name: /cases/i })).toBeVisible();
    await expect(englishNav.getByRole('link', { name: /contact/i })).toBeVisible();
  });
});