const studentA = {
  firstName: "peeraphat", // string
  lastName: "thongfueng", // string
  age: 18,  // number
  isActive: false // boolean
}
const studentB = {
  firstName: "somchai", // string
  lastName: "yindee", // string
  age: 19,  // number
  isActive: true  // boolean
}
const studentC = {
  firstName: "somying", // string
  lastName: "jaidee", // string
  age: 17,  // number
  isActive: true  // boolean
}
const studentSet = [studentA, studentB, studentC];

// function
// param = parameter
// นี่คือการประกาศเฉยๆ
function getFirstName(index) {
  // logic
  const result = studentSet[index]?.firstName;

  // result = true
  // !result = false
  // !true = false
  // !false = true
  if (!result) {
    // logic
    return 'ไม่พบข้อมูล';
  }
  
  return result;
}

const index = 3;
const myFirstName = getFirstName(index);
console.log({
  index: index,
  result: myFirstName
})

// Arrow function
// นี่คือการประกาศเฉยๆ
// const getLastName = (param1, param2, paramN) => {
//   // logic
// }

// const resultOf1 = 1;
// const resultOf2 = 2;
// const resultOfN = "N";
// // นี่คือการเรียกใช้
// getFirstName(resultOf1, resultOf2, resultOfN)
// getLastName(resultOf1, resultOf2, resultOfN)