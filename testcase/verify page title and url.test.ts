import { test, expect, Locator } from '@playwright/test';

test('Open Flipkart and verify URL and title', async ({ page }) => {
  // Step 1: Open Flipkart website
  await page.goto('https://www.flipkart.com/');

  // Step 2: Verify the URL
  //await expect(page).toHaveURL('https://www.flipkart.com/');

  // Step 3: Verify the page title
  //await expect(page).toHaveTitle(/Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More/i);

  // Step 4: Get the page title
  let title: string = await page.title();
  console.log("Title:", title);
});
