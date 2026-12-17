import LoginPage from './pages/LoginPage.ts';
import { createFakePage } from './utils/fake-page.ts';
import type { LoginData, User } from './types.ts';

const users: User[] = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// find trả về User | undefined: phải xử lý trường hợp không thấy
const admin = users.find((user) => user.role === 'admin');
if (!admin) {
  throw new Error('Không có tài khoản admin trong data test');
}

const adminLoginData: LoginData = {
  email: process.env.ADMIN_EMAIL ?? admin.email,
  password: process.env.ADMIN_PASSWORD ?? '',
};

const userLoginData: LoginData = {
  email: process.env.ADMIN_EMAIL ?? admin.email,
  password: process.env.ADMIN_PASSWORD ?? '',
  rememberMe: true
};

const managerLoginData: LoginData = {
  email: process.env.ADMIN_EMAIL ?? admin.email,
  password: process.env.ADMIN_PASSWORD ?? '',
  rememberMe: false
}; 

const loginPage = new LoginPage(createFakePage());
await loginPage.open();

const title: string = await loginPage.getTitle();
console.log(`Tiêu đề: ${title}`);

await loginPage.login(adminLoginData);
console.log('Xong');
await loginPage.login(userLoginData);
console.log('Xong');
await loginPage.login(managerLoginData);
console.log('Xong');
