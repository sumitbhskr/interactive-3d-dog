// Filter =>
// Array ke har element par condition check karta hai
//Sirf wahi elements rakhta hai jo condition true ho
//Naya array return karta hai
//Original array ko change nahi karta

//filter out odd elements

// let arr = [1, 9, 2, 4, 5, 6, 7, 8];

// function fun(ele){
//     return ele % 2 != 0;   // short & clean
// }

// let brr = arr.filter(fun);

// console.log(arr); // original array
// console.log(brr); // filtered array (odd numbers)



// let arr = [1, 9, 2, 4, 5, 6, 7, 8];
// console.log(arr);

// arr = arr.filter((ele) =>{
//     return (ele<5) ;
// })
// console.log(arr);

// ya 

let arr = [1, 9, 2, 4, 5, 6, 7, 8];
console.log(arr);
arr = arr.filter(ele => (ele<3));
console.log(arr);



// filter out even elements
// let arr = [1, 9, 2, 4, 5, 6, 7, 8];

// function isEven(ele){
//     return ele % 2 === 0;
// }

// let evenArr = arr.filter(isEven);

// console.log(arr);      // original array
// console.log(evenArr); // even numbers


