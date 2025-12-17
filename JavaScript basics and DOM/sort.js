// let arr = [1, 9, 2, 7];
// console.log(arr);

// arr = arr.sort();
// console.log(arr);

// arr = arr.sort((a, b)=> b-a);
// console.log(arr);

// let arr = [1, -9, -2, 7];
// console.log(arr);

// arr = arr.sort(); // is - value pr galat sorting deta hai
// console.log(arr);

// arr = arr.sort((a, b) => a - b); // shi sorting nagtive value k liy is trha hoti h
// console.log(arr);



let arr = [1, -9, -2, 7];
console.log(arr);

arr = arr.sort((a, b) => Math.abs(a)-Math.abs(b)); //abs sort 
console.log(arr);


