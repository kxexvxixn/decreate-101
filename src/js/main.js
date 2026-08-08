// const ค่าคงที่ ไม่สามารถประกาศหรือระบุซ้ำได้
// let ไม่ใช่ค่าคงที่ สามารถประกาศซ้ำได้

/* const firstName = "Peeraphat";
console.log('label:firstName', firstName); */

// let age = 18;
// console.log('label:age', age);

// age = 20;
// console.log("label:age", age);

// const data1 = "10"; // String
// const data2 = 20; // Number

// const result = data1 + data2;
// console.log("result", result);

// const firstName = "peearphat";
// const lastName = "thongfueng";

// const result = firstName + lastName;
// console.log("result", result);

// Boolean: True, False
// const isHuman = false; // Boolean
// const result = isHuman ? "Yes that human" : "No that animal"
// console.log(result);

// Object
// const objectA = {
//   key1: value1,
//   key2: value2,
// }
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
// console.log("firstName", studentB.firstName)
// console.log("age", studentB.age)

// console.log("firstName", studentA.firstName);
// console.log("isActive", studentA.isActive ? "ยังใช้งานอยู่จ้า" : "โดนไล่ออกไปแล้ว");

const studentSet = [studentA, studentB, studentC];
// studentSet มี index อะไรบ้าง
// index: 0 -> studentA
// index: 1 -> studentB
// index: 2 -> studentC
// const result = studentSet[2]

console.log("firstName", studentSet[2].firstName)