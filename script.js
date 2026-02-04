let students = ["Quý", "Nam", "Lan", "Hùng", "Nam"];

console.log(students);

let checkIndex = prompt(
  ` Nhập vào tên mà bạn muốn tìm vị trí index trong mảng`,
).trim();

for (let i = 0; i < students.length; i++) {
  if (checkIndex === students[i]) {
    console.log(` Tìm thấy tên ${checkIndex} trong mảng tại vị trí ${i}`);
    break;
  } else {
  }
}
let newStudent = students.join();

console.log(newStudent);

let studentsReverse = students.reverse();

console.log(studentsReverse);

let checkName = prompt(` Nhập vào tên có tồn tại trong mảng hay không`).trim();
for (let i = 0; i < students.length; i++) {
  if (checkName === students[i]) {
    console.log(` Tên ${checkName} tồn tại trong mảng`);
  } else {
    console.log(`Tên ${checkName} không tồn tại trong mảng`);
  }
}

let money = [100, 200, 300, 400];

for (const index of money) {
  console.log(`${index}`);
}

for (const value in money) {
  console.log(`${value}`);
}

let sum = 0;
for (let i = 0; i < money.length; i++) {
  if (i % 2 === 0) {
    sum += money[i];
  }
}
console.log(`Các phần tử chẵn: ${sum}`);
