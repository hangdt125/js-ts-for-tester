const statusCodes = [200, 404, 200, 500];
let failCount = 0;
// Lỗi 1: Lặp thừa một lượt, lượt cuối đọc ra undefined 
for (let i = 0; i <= statusCodes.length; i++) {
  if (statusCodes[i] !== 200) {
    failCount++;
  }
}
console.log(`FAIL: ${failCount}`);

// Lỗi 2: Ra chỉ số dạng chuỗi '0', '1', không phải phần tử
for (const i in statusCodes) {
  console.log(`Request ${i + 1}: ${statusCodes[i]}`);
}

// Lỗi 3: Dùng ngay kết quả của find. 
// Không tìm thấy thì ra undefined, gọi hàm trên đó là dừng với TypeError
const firstError = statusCodes.find(code => code >= 600);
console.log(firstError.toString());