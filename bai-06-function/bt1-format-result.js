const results = [
  { name: "Mở trang đăng nhập Admin", status: "PASS", durationMs: 1250 },
  { name: "Đăng nhập sai mật khẩu", status: "FAIL", durationMs: 980 },
  { name: "Mở trang đăng nhập Admin", status: "PASS" },
];

const formatResult = ({ name, status, durationMs = 0 }) => {
  return (`${status} | ${name} | ${durationMs} ms`);
};

const printAll = (list, formatter) => {
    for  (let item of list) {
        console.log(formatter(item))
    }
}

printAll(results, formatResult);
