// let x = document.querySelector("h1");
// console.log(x);

// let x = document.querySelector("h2");
// setTimeout(function(){
//   x.style.color= "red";
//   x.style.fontFamily = "sans-serif";
// },4000)

// let y = document.querySelector("h1");
// setTimeout(function(){
//     y.style.backgroundColor = "Black";
// y.innerHTML= "Changed";
// }, 2000)

// EventListener =>
let x = document.getElementById("ele1"); // Pikachu
let y = document.getElementById("ele2"); // Charizard
let z = document.getElementById("ele3"); // Mewtwo

// Pikachu click
x.addEventListener("click", function () {
  x.style.color = "yellow";
  x.style.backgroundColor = "red";
});

// Pikachu mouse leave
x.addEventListener("mouseleave", function () {
  x.style.color = "black";
  x.style.backgroundColor = "white";
});

// Charizard hover
y.addEventListener("mouseenter", function () {
  y.style.color = "white";
  y.style.backgroundColor = "orange";
});

y.addEventListener("mouseleave", function () {
  y.style.color = "black";
  y.style.backgroundColor = "white";
});

// Charizard click → change Mewtwo + Pikachu text
y.addEventListener("click", function () {
  z.style.color = "white";
  z.style.backgroundColor = "green";
  x.innerHTML = "Bulbasaur";
});

// Mewtwo click
z.addEventListener("click", function () {
  z.style.color = "white";
  z.style.backgroundColor = "purple";
});

