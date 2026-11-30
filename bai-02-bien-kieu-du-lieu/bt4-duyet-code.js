var baseUrl = 'https://crm.anhtester.com/';   //Lỗi 1. Dùng let thay cho var. Lỗi 2: baseUrl không có / ở cuối
const loginUrl = '${baseUrl}/admin/authentication'; // Lỗi 3: dùng backtick với chuỗi có chứa biến
const rawHeading = '\n            Login        ';
const quantityText = '10';
const retryCount = 0;
console.log(loginUrl);
console.log(rawHeading == 'Login'); // Lỗi 4: dùng == để so sánh thay cho ===. Lỗi 5: Dùng chuỗi chưa trim() để so sánh
console.log(quantityText + 5);
console.log('900' > '1250'); // Lỗi 6: Sử dụng > để so sánh giữa 2 chuỗi. Cần chuyển về dạng số Number() trước khi so sánh
retryCount++;
console.log(retryCount);