const button =
document.getElementById("openBtn");


const opening =
document.getElementById("opening");


const main =
document.getElementById("main");


const video =
document.getElementById("birthdayVideo");





button.addEventListener(

"mouseover",

()=>{


let x =
Math.random()*200-100;


let y =
Math.random()*200-100;



button.style.transform =
`translate(${x}px,${y}px)`;


}

);






button.addEventListener(

"click",

()=>{


opening.style.display="none";


main.style.display="block";


video.muted=false;


video.play();


}

);