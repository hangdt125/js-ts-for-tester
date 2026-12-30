type User = { email: string; role: string; loginPath: string };

// Lỗi 1: any ở tham số, biến, giá trị trả về
const users: any = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
];

// Lỗi 4: Dấu ! sau biến: users.find(...)!
function findUser(role: string): User {
  return users.find((user: any) => user.role === role)!;
}

//Lỗi 2: // @ts-ignore phía trên một dòng -> Che lỗi của dòng ngay dưới, lỗi vẫn còn nguyên
// @ts-ignore
const timeout: number = '30000';
console.log(timeout + 1000);

// Lỗi 3: Ép kiểu {} as User, data as any -> Object rỗng vẫn được coi là User
const pmUser = {} as User;
console.log(pmUser.email.toUpperCase());

const customer = findUser('customer');
console.log(customer.loginPath);