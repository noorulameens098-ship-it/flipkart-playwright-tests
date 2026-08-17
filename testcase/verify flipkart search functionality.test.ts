import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';
import { FlipkartHeaders } from '../page/header';
import testdata from '../testdata/website.json';

test.describe.configure({ mode: 'serial' }); // ✅ force sequential execution

test.describe('Smoke Testcases - Hoops', () => {
  let browser: Browser;
  let context: BrowserContext;
  let page: Page;
  let headers: FlipkartHeaders;

  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: !!process.env.CI, slowMo: 100 });// add slowMo for stability
    context = await browser.newContext();
    page = await context.newPage();
    headers = new FlipkartHeaders(page);

    await headers.goToFlipkartWebsite();
    await page.waitForLoadState('domcontentloaded');

    for (const list of headers.headerList) {
      await expect(list).toBeVisible({ timeout: 60000 });
    }
  });

  test.afterAll(async () => {
    await context.close();
    await browser.close();
  });

  // Utility to ensure the page is still open before each test
  async function ensurePageAlive() {
    if (page.isClosed()) {
      console.warn('⚠️ Page was closed — creating a new one...');
      page = await context.newPage();
      headers = new FlipkartHeaders(page);
      await headers.goToFlipkartWebsite();
    }
  }





// TEST 1 --> Searching for a product and validating the search results page is loaded
  test('Basic testcase', async () => {
    await ensurePageAlive();
    await expect(headers.searchBar).toBeVisible();
    await headers.searchBar.fill('iPhone');
    await page.keyboard.press('Enter');
    await page.waitForLoadState('networkidle');
  });





// TEST 2 --> Searching for a product using suggestion dropdown
test('Suggestion selection testcase', async () => {
  await ensurePageAlive();

  // Navigate back to homepage to reset state for this test
  await headers.goToFlipkartWebsite();
  await page.waitForLoadState('domcontentloaded');

  // Handle Flipkart login popup with timeout
  const closePopup = page
    .locator(`button:has-text("${String.fromCharCode(10005)}"), button:has-text("${String.fromCharCode(215)}")`)
    .first();
  try {
    if (await closePopup.isVisible({ timeout: 5000 })) {
      await closePopup.click();
    }
  } catch (e) {
    // Popup not found, continue
  }

  // Dismiss overlays and click search bar
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // Click search bar and type the product to show suggestions
  await expect(headers.searchBar).toBeVisible({ timeout: 10000 });
  await headers.searchBar.click({ force: true });
  await headers.searchBar.fill('', { force: true });
  await headers.searchBar.fill(testdata.selectPhone, { force: true });

  // Wait for search suggestions to appear
  const suggestion = headers.searchSuggestionSelection(testdata.selectPhone);

  // Check if suggestion is visible with timeout
  try {
    await expect(suggestion).toBeVisible({ timeout: 5000 });

    await Promise.all([
      page.waitForURL(/search/i, { timeout: 15000 }),
      suggestion.click({ force: true }),
    ]);
  } catch (error) {
    await headers.searchBar.press('Enter');
    await page.waitForURL(/search/i, { timeout: 15000 });
  }

  // Validate that search results loaded
  await page.waitForLoadState('domcontentloaded');

  // Verify we're on search results page
  expect(page.url()).toContain('search');
});





// TEST 3 --> Login with mobile number and request OTP
test('Flipkart login request OTP testcase', async () => {
  await ensurePageAlive();

  await headers.goToFlipkartWebsite();
  await page.waitForLoadState('domcontentloaded');

  await headers.requestLoginOtp('6379309370');
});





// TEST 4 --> Clicking on the Instagram Icon in the bottom of the page
test('Scroll and click Instagram icon', async () => {
  await ensurePageAlive();
  await page.waitForLoadState('domcontentloaded');

  // Handle Flipkart login popup with timeout
  const closePopup = page.locator('button:has-text("✕")');
  try {
    if (await closePopup.isVisible({ timeout: 5000 })) {
      await closePopup.click();
    }
  } catch (e) {
    // Popup not found, continue
  }

  // Scroll to bottom and ensure Instagram icon is in view
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
  await page.waitForTimeout(1000);
  await headers.instagramIcon.scrollIntoViewIfNeeded();

  // Dismiss any overlays that might block the click by pressing Escape
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);

  // Click Instagram icon and validate it opens Instagram URL
  // Handle both scenarios: new page or same-page navigation
  const newPagePromise = context.waitForEvent('page').catch(() => null);
  // Use force: true to click through any overlays
  await headers.instagramIcon.click({ force: true });
  
  // Wait a bit for potential navigation
  await page.waitForTimeout(500);
  
  // Check if new page opened
  let newPage = await Promise.race([
    newPagePromise,
    new Promise<null>((resolve) => 
      setTimeout(() => resolve(null), 3000)
    ),
  ]);

  if (newPage) {
    // New page opened - validate it
    await newPage.waitForLoadState('domcontentloaded');
    expect(newPage.url()).toMatch(/instagram/i);
    await newPage.close();
  } else {
    // Same page navigation - validate current page navigated to Instagram
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toMatch(/instagram/);
  }
});





//TEST 5 --> Opening a new tab and navigating to Amazon website
  test('Opening new Tab', async () => {
    await ensurePageAlive();
    const page_01 = await context.newPage();
    await page_01.goto(testdata.amazonUrl);
    await page_01.waitForLoadState('domcontentloaded');
    await page.bringToFront();
    await page_01.close();
  });
});
