const { test, expect } = require('playwright/test');

async function login(page, username, password) {
  await page.goto('/');
  await page.locator('#user-name').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
}

test('TC-01: standard_user logs in successfully', async ({ page }) => {
  await login(page, 'standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('TC-02: locked_out_user is refused', async ({ page }) => {
  await login(page, 'locked_out_user', 'secret_sauce');
  const error = page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
  await expect(error).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).not.toHaveURL(/\/inventory\.html$/);
  await expect(page.locator('#login-button')).toBeVisible();
});

test('TC-03: wrong password is refused', async ({ page }) => {
  await login(page, 'standard_user', 'incorrect_password');
  const error = page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
  await expect(error).toHaveText('Epic sadface: Username and password do not match any user in this service');
  await expect(page).not.toHaveURL(/\/inventory\.html$/);
  await expect(page.locator('#login-button')).toBeVisible();
});
