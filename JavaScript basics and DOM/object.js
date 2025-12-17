//Object is kind of like map/dictionery where we have key-pairs
// let deatils = ["sumit", 24, 92.4, false];
// deatils[0] = "amit";
// console.log(deatils);

let obj = {
  name: "sumit",
  "nick name": "sumi",
  age: 24,
  percentage: 92.3,
  isMarried: false,
};

// console.log(obj);
// console.log(obj.age);
// obj["age"] = 30;
// console.log(obj["age"]);
// obj.age = 40;
// console.log(obj.age);

// for in loop = >
for (const key in obj) {
  console.log(key, obj[key]);
}
