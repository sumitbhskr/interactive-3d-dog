let main = document.getElementById("main");
let arr =
 ["https://i.pinimg.com/736x/37/f4/55/37f45508b6067fdd4ee317586e139f1b.jpg",
 "https://i.pinimg.com/1200x/4e/97/d0/4e97d0f7c6d167c1eb29e920220cafa3.jpg",
 "https://i.pinimg.com/736x/bf/c7/51/bfc7516cc33aff4953ed51a262e4636e.jpg",
 "https://i.pinimg.com/736x/ed/28/03/ed2803ab164232b375434e74b515a392.jpg",
 "https://i.pinimg.com/1200x/65/6f/0f/656f0f76d651692a2590582680c27dac.jpg",
 "https://i.pinimg.com/736x/a0/8d/1b/a08d1b025ab9fe00d03d8dab98fddaeb.jpg"];
 let s = "";
for(let i=1; i<=48; i++){
    let r = Math.floor(Math.random()*arr.length);
    s += `<div class="card"><img src=${arr[r]}></div>`;
}
main.innerHTML = s;


