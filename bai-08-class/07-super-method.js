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
    //Kế thừa từ class cha, truyền tham số vào constructor của class cha
    super('/admin/authentication');
  }

  // Viết lại open(): làm việc của class cha trước, rồi thêm việc riêng
  open() {
    super.open();
    console.log('Chờ ô Email Address hiển thị');
  }
}

const loginPage = new LoginPage();
loginPage.open();