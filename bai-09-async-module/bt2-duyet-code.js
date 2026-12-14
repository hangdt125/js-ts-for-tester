// Lỗi 1: import thiếu đuôi .js
import { buildUrl } from "./utils/url";

//Lỗi 2: Nhầm { } giữa named và default
import { BasePage } from "./pages/BasePage.js";
import { delay } from "./utils/delay.js";

async function checkRole(role) {
  // Lỗi 3: Chờ cứng "cho chắc": setTimeout, hàm delay, page.waitForTimeout()
  await delay(300);
  if (role === "guest") {
    // Lỗi 4: throw 'chuỗi' thay vì throw Error
    throw "Vai trò không hợp lệ";
  }
  return `${role}: OK`;
}

console.log(typeof BasePage, buildUrl("/admin/authentication"));

// Lỗi 5: Dùng forEach cho hàm async
["admin", "customer", "guest"].forEach(async (role) => {
  try {
    // Lỗi 6: Thiếu await cho kết quả trả về từ Promise
    const result = checkRole(role);
    console.log(result);
    // Lỗi 7: catch (error) {} rỗng, hoặc chỉ console.log rồi chạy tiếp
  } catch (error) {
    throw error;
  }
});

console.log("Xong tất cả");
