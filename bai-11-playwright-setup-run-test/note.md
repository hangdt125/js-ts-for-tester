Bài tập 3: 
Sau khi đổi locator của button Login bằng page.getByRole('button', { name: 'Đăng nhập' })
-> Lỗi: element(s) not found
Lỗi này là không tìm thấy phần tử, khác với lỗi ở phần 5 là có tìm thấy phần tử, nhưng tiêu đề của phần tử không giống expectation.
Validation của test case có timeout là 5 giây, trong 5 giây, playwright sẽ kiểm tra nhiều lần.