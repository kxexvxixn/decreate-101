// Ternary
// condition ? result1 : result2

// if / else
if (condition) {
  // ทำงานตอนที่ condition = true
} else {
  // ทำงานตอนที่ ไม่เข้าเงื่อนไขใดๆ
}

// start
if (condition1) {
  // ทำงานตอนที่ condition1 = true
} else if (condition2) {
  // ทำงานตอนที่ condition2 = true
} else if (condition3) {
  // ทำงานตอนที่ condition3 = true
} else {
  // ทำงานตอนที่ ไม่เข้าเงื่อนไขใดๆ
}
// end


// switch
const studentC = {
  firstName: "somying", // string
  lastName: "jaidee", // string
  age: 17,  // number
  isActive: true  // boolean
}
switch(studentC.isActive) {
  case true:
    // work
    // ทำงานตอนที่ condition1 = true
    console.log('ยังอยู่จ้า')
    break;
  case false:
    // ทำงานตอนที่ condition2 = true
    // work
    console.log('ไล่ออกแล้วจ้า')
    break;
  default:
    // ทำงานตอนที่ ไม่เข้าเงื่อนไขใดๆ
    console.log('error นะจ๊ะ')
    // work
}