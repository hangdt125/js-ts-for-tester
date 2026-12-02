const actualStr = '\n            Forgot Password        ';
const expectedStr = "Forgot Password";
const cleanStr = actualStr.trim();

// Dùng if - else
if (!cleanStr) {
    console.log("FAIL, the string is not empty")
}
else if (cleanStr !== expectedStr) {
    console.log("FAIL, the expected string is ${expectedStr}, actual string is ${cleanStr}")
}
else {
    console.log("PASS")
}

// Dùng toán tử 3 ngôi
const result = !cleanStr || cleanStr !== expectedStr ? "FAIL":"PASS"
console.log(result)
