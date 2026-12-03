const defaultUser = { email: 'admin@example.com', role: 'admin', profile: { language: 'en' } };

// Lỗi 3: Giá trị mặc định viết sau nên đè mất giá trị mới
const customer = { role: 'customer', ...defaultUser };
console.log(customer.role);

const copy = { ...defaultUser };

//Lỗi 4: Sao chép nông, sau đó sửa object lồng bên trong, dẫn tới object gốc bị thay đổi
copy.profile.language = 'vi';
console.log(defaultUser.profile.language);

const sameData = { role: 'admin' };

// Lỗi 2: So sánh trực tiếp 2 object với nhau. Expect: cần so sánh từng thuộc tính của 2 object với nhau
console.log(sameData === { role: 'admin' });

// Lỗi 5: Sử dụng thuộc tính bị undefined mà không có ?. dẫn tới TypeError: Cannot read properties of undefined 
console.log(defaultUser.company.name);

// Lỗi 1: JSON.parse(user) khi user đã là Object
const user = JSON.parse(defaultUser);
console.log(user.email);