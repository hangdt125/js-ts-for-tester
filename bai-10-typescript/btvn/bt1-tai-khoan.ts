import { buildUrl } from "../utils/url.ts";

interface User {
  email: string;
  role: string;
  loginPath: string;
  isActive?: boolean;
}

const users: User[] = [
  {
    email: "admin@example.com",
    role: "admin",
    loginPath: "/admin/login",
    isActive: true,
  },
  {
    email: "manager@example.com",
    role: "manager",
    loginPath: "/manager/login",
    isActive: true,
  },
  {
    email: "user@example.com",
    role: "user",
    loginPath: "/user/login",
  },
  {
    email: "guest@example.com",
    role: "guest",
    loginPath: "/guest/login",
    isActive: false,
  },
];

function findByRole(role: string): User | undefined {
  return users.find((user) => user.role === role) || undefined;
}

users.map((user) => {
  const userUrl = buildUrl(user.loginPath);
  const result = findByRole(user.role);
  if (!result) {
    console.log("Không có user nào với role đã chọn");
  } else if (result.role === "guest") {
    console.log("Không có user guest");
  } else console.log({ email: user.email, url: userUrl });
});
