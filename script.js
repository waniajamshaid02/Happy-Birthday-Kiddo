const title = document.getElementById("title");
const text = document.getElementById("text");
const button = document.getElementById("next");

const container = document.querySelector(".container");
const letter = document.getElementById("letter");

let scene = 0;

// Intro animation
gsap.from(".container",{
    opacity:0,
    y:40,
    duration:2
});

button.addEventListener("click",()=>{

    gsap.to(".container",{
        opacity:0,
        duration:.5,
        onComplete:nextScene
    });

});

function nextScene(){

scene++;

if(scene==1){

title.innerHTML="There are billions of stars.";

text.innerHTML="Most people spend their whole lives looking at them...";

button.innerHTML="Continue";

}

else if(scene==2){

title.innerHTML="Yet tonight...";

text.innerHTML="Only one feels different.";

button.innerHTML="Continue";

}

else if(scene==3){

title.innerHTML="Some people";

text.innerHTML="quietly become a place you never want to leave.";

button.innerHTML="Continue";

}

else if(scene==4){

title.innerHTML="Home";

text.innerHTML="was never a place.<br><br>It was always a person.";

button.innerHTML="Continue";

}

else if(scene==5){

title.innerHTML="✨";

text.innerHTML="That person...<br><br>is you, Kiddo.";

button.innerHTML="One Last Thing";

}

else if(scene==6){

container.style.display="none";

letter.classList.remove("hidden");

gsap.from("#letter",{

opacity:0,

y:60,

duration:2

});

// Confetti / fireworks effect
confetti({
    particleCount:250,
    spread:180,
    origin:{y:.6}
});

setTimeout(()=>{
confetti({
particleCount:150,
angle:60,
spread:90,
origin:{x:0}
});
},400);

setTimeout(()=>{
confetti({
particleCount:150,
angle:120,
spread:90,
origin:{x:1}
});
},800);

setTimeout(()=>{
confetti({
particleCount:250,
spread:360
});
},1500);

return;

}

gsap.fromTo(".container",
{
opacity:0,
y:30
},
{
opacity:1,
y:0,
duration:.8
});

}