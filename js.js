let add = document.getElementById("add");
let num = document.getElementById("num");
let minus = document.getElementById("minus");
let reset = document.getElementById("reset");
let n = 0;
let x = false
let z = 1
let tx = document.getElementById("tx")

function update(){
  if (n > 0){
      num.style.color = "greenyellow";
      num.style.textShadow = "1px 1px 0px black";
  }else if (n < 0){
      num.style.color = "red";
      num.style.textShadow = "1px 1px 0px black";
  }else{
      num.style.color = "black";
      num.style.textShadow = "1px 1px 0px white";
  }}

  update()



add.addEventListener("click", function() {

num.textContent = n += z
update()
});

minus.addEventListener("click", function() {

num.textContent = n -= z
update()
})

reset.addEventListener("click", function() {

if (n > 10 || n < -10){
if (confirm("are you sure you want to reset your number?")) {
n = 0
num.textContent = n
update()}

}else {
n = 0
num.textContent = n
update()
}
})

tx.addEventListener("click", function() {

   if (x == true) {
      z = 1
      x = false
      tx.textContent = "2x"
   }else{
      z = 2
      x = true
      tx.textContent = "1x" 
    }
});
