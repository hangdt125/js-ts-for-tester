require('dotenv').config();

let env = (process.env.ENV ?? "dev").trim().toLowerCase();
let timeout;
const configRetries = 0;

switch (env) {
  case "dev":
    timeout = 60000;
    break;
  case "staging":
    timeout = 30000;
    break;
  case "prod":
    timeout = 15000;
    break;
  default:
    "Giá trị ENV không hợp lệ";
    configRetries = 2;
}

console.log(timeout);
