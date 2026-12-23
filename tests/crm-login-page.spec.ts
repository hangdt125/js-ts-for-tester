import { test, expect } from '@playwright/test';

test('Trang đăng nhập Admin CRM có đúng tiêu đề', async ({ page }) => {
  await page.goto('https://crm.anhtester.com/admin/authentication');

  // Tiêu đề trên tab trình duyệt (thẻ <title>)
  await expect(page).toHaveTitle('Perfex CRM | Anh Tester Demo - Login');
});

test('Trang đăng nhập Admin CRM hiện tiêu đề Login và nút Login', async ({ page }) => {
  await page.goto('https://crm.anhtester.com/admin/authentication');

  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  
});

test('Vào forgot password và kiểm tra tiêu đề', async ({ page }) => {
  await page.goto('https://crm.anhtester.com/admin/authentication/forgot_password');

  await expect(page.getByRole('heading', { name: 'Forgot Password' })).toBeVisible();
});

;

