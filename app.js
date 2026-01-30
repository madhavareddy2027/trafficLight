let redColor =document.getElementById('redColor');
let yellowColor =document.getElementById('yellowColor');
let greenColor =document.getElementById('greenColor');

let trunRed = document.getElementById('turnRed');
let trunYellow =document.getElementById('trunYellow');
let trunGreen =document.getElementById('trunGreen');


redColor.addEventListener('click',()=>{
   turnRed.style.backgroundColor = "red";
    turnYellow.style.backgroundColor = "#4b5069";
    turnGreen.style.backgroundColor = "#4b5069";
    redColor.style.backgroundColor = "red";
    yellowColor.style.backgroundColor = "#4b5069";
    greenColor.style.backgroundColor = "#4b5069";

});

yellowColor.addEventListener('click',()=>{
    turnYellow.style.backgroundColor = "yellow";
    turnRed.style.backgroundColor = "#4b5069";
    turnGreen.style.backgroundColor = "#4b5069";
    redColor.style.backgroundColor = "#4b5069";
    yellowColor.style.backgroundColor = "yellow";
    greenColor.style.backgroundColor = "#4b5069";

});


greenColor.addEventListener('click',()=>{
    turnGreen.style.backgroundColor = "green";
    turnRed.style.backgroundColor = "#4b5069";
    turnYellow.style.backgroundColor = "#4b5069";
    redColor.style.backgroundColor = "#4b5069";
    yellowColor.style.backgroundColor = "#4b5069";
    greenColor.style.backgroundColor = "green";

});


