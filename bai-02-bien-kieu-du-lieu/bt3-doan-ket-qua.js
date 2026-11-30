const result1 = 1 + 2 + '3' //33
const result2 = '1' + 2 + 3 //123
const result3 = '5' * '2' //10 - chuỗi từ động chuyển thành só trong phép nhân
const result4 = 'a' === 'A' //false
const result5 = 'Login' !== 'login' //true
const result6 = 0.1 + 0.2 === 0.3 //false
const result7 = 'a-b-c'.replace('-', '') //ab-c
const result8 = 'Remember me'.split(' ').length //2
const result9 = typeof Number('abc') //NaN
const result10 = true && false || true //true

console.log(result1)
console.log(result2)
console.log(result3)
console.log(result4)
console.log(result5)
console.log(result6)
console.log(result7)
console.log(result8)
console.log(result9)
console.log(result10)
