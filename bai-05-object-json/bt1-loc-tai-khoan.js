const fs = require("node:fs");

// ===== 1. Đọc data test từ file JSON =====
const users = JSON.parse(
  fs.readFileSync("bai-05-object-json/data/users.json", "utf8"),
);

// Filter các account ở trạng thái active
const actvivatedAccounts = users.filter((user) => user.isActive === true);

// In email và role của các account ở trạng thái active
for ({email, role} of actvivatedAccounts ) {
    console.log(`${email}: ${role}`)
}