import { test, expect, Page, chromium, Browser, webkit } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('google test', async ({ }) => {
  //let browser: Browser = await webkit.launch({ headless: false });
  let browser: Browser = await chromium.launch({channel:'msedge', headless: false });
  let page: Page = await browser.newPage();
  await page.goto('https://google.com');
  let title = await page.title();
  console.log('title: ' + title);
  let url: string = page.url();
  console.log('url: ' + url);
  await page.waitForTimeout(5000);
});

//testing123@email.com
//test@123