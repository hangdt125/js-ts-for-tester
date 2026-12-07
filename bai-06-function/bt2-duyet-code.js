const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];

// Lỗi 1: Hàm không return, nhất là arrow function có { } -> Hàm trả undefined, không báo lỗi
const getEmails = (list) => { list.map((user) => user.email); };
console.log(getEmails(users));

// Lỗi 2: (role) => { status: status } -> { } bị hiểu là thân hàm, kết quả undefined
const createResult = (status) => { status: status };
console.log(createResult('PASS'));

// Lỗi 3: Tham số mặc định đứng trước tham số bắt buộc -> Đối số gán lệch, tham số sau thành undefined
function buildUrl(baseUrl = 'https://crm.anhtester.com', path) {
  return `${baseUrl}${path}`;
}
console.log(buildUrl('/admin/authentication'));

// Lỗi 4: console.log(getRole) thiếu ()	-> Không gọi hàm, in ra [Function: getRole]
function getRole() {
  return users[0].role;
}
console.log(getRole);

// Lỗi 5: Truyền done() làm callback -> Hàm chạy ngay, thứ được truyền là kết quả
function done() {
  console.log('xong');
}
setTimeout(done(), 100);