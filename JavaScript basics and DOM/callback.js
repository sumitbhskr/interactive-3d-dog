// callback ek esa function hota  hai jo 
// ek function k andar pass hota hai

function product(a, b, c){
   return a*b*c;
} 
// console.log(product(5, -1, 2.8));


function fun(x, y){
    let a = x(2, 5, 4);
 console.log(x-y);
 
}
fun(product, 7);