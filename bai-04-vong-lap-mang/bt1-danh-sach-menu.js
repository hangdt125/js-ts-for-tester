const menu = ["  Dashboard", "Customers ", "", " Projects  ", "Tasks\n"];

// Dùng map để loại bỏ khoảng trắng ở mỗi phần từ
// sau đó dùng filter để loại bỏ các phần tử rỗng
const cleanedMenu = menu
  .map((item) => item.trim())
  .filter((item) => item !== "");
console.log("Danh sách mảng sau khi làm sạch: ", cleanedMenu);

//in từng tên kèm số thứ tự từ 1 bằng for
console.log("Danh sách các phần tử xếp theo thứ tự: ")
for (let i = 0; i < cleanedMenu.length; i++) {
  console.log(`${i + 1}: ${cleanedMenu[i]}`);
}

// kiểm danh sách có Projects không bằng includes.

const str = "Projects";
if (cleanedMenu.includes(str)) {
  console.log(`\nMảng có chứa ${str}`);
} else {
  console.log(`\nMảng KHÔNG chứa ${str}`);
}
