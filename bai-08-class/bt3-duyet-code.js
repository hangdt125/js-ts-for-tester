class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }
  open() {
    console.log(`Mở trang ${this.url}`);
  }
}
class LoginPage extends BasePage {
  constructor() {
    //Lỗi 1: Class con có constructor nhưng thiếu super(), hoặc dùng this trước super()
    this.emailLabel = 'Email Address';
    super('/admin/authentication');
  }
  login(email) {

    //Lỗi 3: Trong method đọc thuộc tính mà thiếu this.
    console.log(`Điền "${email}" vào ô ${emailLabel}`);
    console.log(email.includes('@') ? 'PASS' : 'FAIL');
  }
}

// Lỗi 2: Thiếu keyword 'new'
const loginPage = LoginPage();
loginPage.open();
loginPage.login('admin@example.com');

//Lỗi về cách tổ chức: Một class chứa locator và thao tác của mọi trang. Ở đây là chứa cả BasePgae và LoginPage