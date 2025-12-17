//Print 1 to 10 but with dealay of 1sec
// after each number gets printed

// for (let i = 1; i<=10; i++) {
//   setTimeout(function () {
//     console.log(i);
//   }, i* 1000);
// }


// for (let i=1; i<=10; i++) {
//   setTimeout(function () {
//     console.log(11-i);
//   }, i* 500);
// }

for (let i = 1; i <= 10; i++) {
  setTimeout(function () {
    console.log(Math.random());
  }, i* 300);
}

// setTimeout(function () {
//   console.log("hello");
// }, 2 * 1000);

// setTimeout(function () {
//   console.log("mello");
// }, 3 * 1000);

// setTimeout(function () {
//   console.log("aur bhai");
// }, 5 * 1000);
