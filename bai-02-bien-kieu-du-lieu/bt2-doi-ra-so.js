const string_1 = ' $2,400.00 ';
const string_2 = '3.600.000 ₫';
const string_3 = 'Showing 1 to 25 of 137 entries'

const number_1 = Number(string_1.replaceAll("$", "").replaceAll(",","").trim())
const number_2 = Number(string_2.replaceAll("₫", "").replaceAll(".","").trim())
const number_3 = Number(string_3.split(" ")[5])

console.log(number_1, typeof(number_1))
console.log(number_2, typeof(number_2))
console.log(number_3, typeof(number_3))