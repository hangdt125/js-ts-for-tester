// npm install playwright@1.40.0 
// --> Lỗi 1: dùng npm install playwright để viết test. Sửa: sau khi init project, dùng lệnh này để cài playwright và bắt đầu viết test trong thư mục /tests
// Lỗi 2: Cài thư viện với bản cũ, không phải bản latest. Sửa: npm install playwright@latest
//npx playwright test --headless
// --> Lỗi 3: Không có tuỳ chọn --headless khi cài playwright. Sửa: bỏ tuỳ chọn này đi

// import { test, expect } from 'playwright'; 
// --> Lỗi 4: Import sai. Sửa: chuyển thành: '@playwright/test'

// test('CRM login page', async ({ page }) => {
//   page.goto('https://crm.anhtester.com/admin/authentication'); 
// Lỗi 5: Thiếu await trước page.goto. Sửa: Bổ sung await
//   await page.waitForTimeout(3000); 
// Lỗi 6: Chờ cứng làm test chậm mà vẫn có thể lỗi. Sửa: Bỏ dòng này đi.
//   expect(page).toHaveTitle('Perfex CRM | Anh Tester Demo - Login'); 
// Lỗi 7: Thiếu await trước expect (...).  Sửa: Bổ sung await
// })