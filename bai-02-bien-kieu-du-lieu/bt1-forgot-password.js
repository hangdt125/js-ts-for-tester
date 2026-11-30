// const: giá trị không gán lại
const baseUrl = 'https://crm.anhtester.com';
const forgotPasswordPage = '/admin/authentication/forgot_password';

const tabTitle =  "Perfex CRM | Anh Tester Demo - Login";
const rawTitle = '\n            Forgot Password        ';
const rawButton = '\n                    Confirm                ';

const fullUrl = baseUrl + forgotPasswordPage;
const cleanTitle = rawTitle.trim();
const cleanButton = rawButton.trim();

console.log("1. Full Url of Forgot Password Page: ", fullUrl)
console.log("2. The length of title before cleaning: ", rawTitle.length)
console.log("3. The length of title after cleaning: ", cleanTitle.length)
console.log("4. The length of button name before cleaning: ", rawButton.length)
console.log("5. The length of button name after cleaning: ", cleanButton.length)