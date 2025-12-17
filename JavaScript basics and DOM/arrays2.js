// let arr = [2, 4, 3, 3];
// arr[0] = 9;
// console.log(arr);

// const arr = [2, 8, 3, 3];
// arr[0] = 9;
// console.log(arr);
// arr = 2.4; // error
// console.log(arr);

arr = [4, "sumit", 7.8, true, [4, 7, 4, 8]];
// console.log(typeof(arr)); // arr ek object hota h javascript k ander

// For Loop =>
// for(let i=0; i<arr.length; i++){
//     console.log(i, arr[i]);
// }

// brr = [3, 7, 3,8, 0, 2];
// console.log(brr);
// for(let i=0; i<arr.length; i++){
//     brr[i] *= 2;
// }
// console.log(brr);

//Forof Loop =>
// for (const ele of brr) {
//   console.log(ele);
// } // is index print nhi kra skta

// brr = [3, 7, 3,8, 0, 2];
// console.log(brr);
// for(let ele of brr){
//     ele *= 2;
//     console.log(ele);
// }
// console.log(brr);

// forEach =>
// brr = [3, 7, 3, 6, 9];
// brr.forEach((ele) => {
//     console.log(ele);
// });

brr = [3, 7, 3, 6, 9];
brr.forEach((ele, i) => {
  console.log(ele, i); // is jgah i ka matalb h i = index us ki imdex print krana
});
