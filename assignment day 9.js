// solution 1
let button = document.createElement("button");
let input= document.createElement("input");
button.innerText="click me!!";
document.querySelector("body").append(input);
document.querySelector('body').append(button);


// solution 2
button.setAttribute("id","btn");
input.setAttribute("placeholder", "username");


// solution 3
let btn=document.querySelector("#btn");
btn.classList.add("btnStyle");


//SOLUTION 4
let h1=document.createElement("h1");
h1.innerHTML ="<ul> DOM PRACTICE</ul>";
document.querySelector("body").append(h1);

// solution 5
let para=document.createElement("p");
para.innerHTML="Apna College <i>Delta</i> Practice";
document.querySelector("body").append(para);
para.classList.add("abc");

