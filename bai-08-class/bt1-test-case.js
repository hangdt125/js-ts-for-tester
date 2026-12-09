class TestCase {
  constructor(id, title) {
    ((this.id = id), (this.title = title), (this.status = "not-run"));
  }

  markPassed() {
    this.status = "passed";
  }
  markFailed() {
    this.status = "failed";
  }
  summary() {
    return `[${this.status}] ${this.id} - ${this.title}`;
  }
}

const testCaseArr = [];
const testCase1 = new TestCase("TC01", "Mở trang đăng nhập");
const testCase2 = new TestCase("TC02", "Đăng nhập thành công");
const testCase3 = new TestCase("TC03", "Mở trang dashboard");
testCaseArr.push(testCase1, testCase2, testCase3);

testCase1.markPassed();
testCase2.markPassed();
testCase3.markFailed();

for (let item of testCaseArr) {
    console.log(item.summary())
}


