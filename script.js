const body = document.body;
let text=document.getElementById("text")
text.innerText=" ";
let temp=text
body.appendChild(temp)
body.addEventListener("keydown", function (event) {
  console.log(event.key);
  
  let key = document.getElementById(event.key);
  key.style.backgroundColor = "black";
  key.style.color = "white";
});

//key up
body.addEventListener("keyup", function (event) {
  console.log(event.key);
  let key = document.getElementById(event.key);
  key.style.backgroundColor = "white";
  key.style.color = "black";
});
