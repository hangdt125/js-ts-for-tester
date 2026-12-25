import BasePage from "../pages/BasePage.js";
import { fakePage } from "../utils/fakePage.js";

const users = [
  {
    email: "admin@example.com",
    role: "admin",
    loginPath: "/admin/authentication",
    isActive: true,
  },
  {
    email: "projectmanager@example.com",
    role: "project-manager",
    loginPath: "/admin/authentication",
    isActive: true,
  },
  {
    email: "customer@example.com",
    role: "customer",
    loginPath: "/authentication/login",
    isActive: false,
  },
];

for (let user of users) {
  console.log(user.role);
  const userPage = new BasePage(fakePage, user.loginPath);
  await userPage.open();
  await userPage.getTitle();
}

console.log("---");
users.forEach(async (user) => {
  console.log(user.role);
  const userPage = new BasePage(fakePage, user.loginPath);
  await userPage.open();
  await userPage.getTitle();
});
