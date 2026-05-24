// =======================
// PASSWORD CHECK
// =======================

function checkPassword(){

const pass =
document.getElementById("password").value;

if(pass === "ILOVEYOU"){

document.getElementById(
"password-screen"
).style.display = "none";

document.getElementById(
"main-content"
).style.display = "block";

document.getElementById(
"main-content"
).classList.add("fade-in");

typeWriter();

startFireworks();

}
else{

alert("❌ Wrong Password ❤️");

}

}

// =======================
// TYPEWRITER EFFECT
// =======================

const birthdayMessage =

`Today is not just your birthday...

Today we celebrate YOU ❤️

Your smile,
your kindness,
your love for animals,
and your beautiful heart
make you truly special.

Happy Birthday Trisha ✨`;

let i = 0;

function typeWriter(){

const target =
document.getElementById("typing-text");

function typing(){

if(i < birthdayMessage.length){

target.innerHTML +=
birthdayMessage.charAt(i);

i++;

setTimeout(typing,40);

}

}

typing();

}

// =======================
// FLOATING HEARTS
// =======================

const container =
document.getElementById(
"hearts-container"
);

const symbols = [
"❤️",
"🌸",
"💖",
"🐾",
"✨",
"🦋"
];

function createHeart(){

const heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML =
symbols[
Math.floor(
Math.random()*symbols.length
)
];

heart.style.left =
Math.random()*100 + "vw";

heart.style.animationDuration =
(Math.random()*8+5)+"s";

heart.style.fontSize =
(Math.random()*20+15)+"px";

container.appendChild(heart);

setTimeout(()=>{
heart.remove();
},12000);

}

setInterval(createHeart,350);

// =======================
// SECRET LETTER
// =======================

function openLetter(){

alert(

`💌 Happy Birthday Trisha ❤️

Meeting you has been one of the most beautiful things in my life.

Your smile brightens ordinary days.

Your kindness touches every soul around you.

Your love for animals says everything about the wonderful person you are.

I hope this year brings happiness,
peace,
success,
new adventures
and countless reasons to smile.

Never forget how special you are.

❤️🐾✨`

);

}

// =======================
// QUIZ
// =======================

function startQuiz(){

let score = 0;

let q1 = prompt(
"Who loves animals the most?\n\nA. Panda\nB. Trisha\nC. Cat"
);

if(
q1 &&
q1.toLowerCase()==="b"
){
score++;
}

let q2 = prompt(
"Who deserves unlimited happiness?\n\nA. Fish\nB. Trisha\nC. Robot"
);

if(
q2 &&
q2.toLowerCase()==="b"
){
score++;
}

let q3 = prompt(
"Who has the kindest heart?\n\nA. Trisha\nB. Penguin\nC. Dinosaur"
);

if(
q3 &&
q3.toLowerCase()==="a"
){
score++;
}

alert(
"🎉 Score: " +
score +
"/3\n\nPerfect Birthday Girl ❤️"
);

}

// =======================
// REASONS GENERATOR
// =======================

const reasons = [

"Your smile can brighten any day ❤️",

"You genuinely care for animals 🐾",

"You make people feel comfortable 🌸",

"You have a beautiful heart ✨",

"You spread happiness wherever you go 😊",

"You are stronger than you think 💪",

"You make ordinary moments special ❤️",

"You are kind without expecting anything back 🌷",

"You make the world softer and better 🐶",

"You are unforgettable ❤️",

"You inspire people around you ✨",

"You deserve all the happiness ❤️"

];

function showReason(){

const randomReason =
reasons[
Math.floor(
Math.random()*reasons.length
)
];

document.getElementById(
"reasonText"
).innerHTML =
randomReason;

}

// =======================
// GIFT COUPONS
// =======================

function giftCoupon(text){

alert(
"🎁 Coupon Unlocked!\n\n" + text
);

}

// =======================
// FIREWORKS
// =======================

function startFireworks(){

confetti({
particleCount:150,
spread:120,
origin:{y:0.6}
});

setTimeout(()=>{

confetti({
particleCount:120,
spread:180,
origin:{y:0.4}
});

},700);

setTimeout(()=>{

confetti({
particleCount:180,
spread:250,
origin:{y:0.2}
});

},1400);

}

// =======================
// AUTO CELEBRATION
// =======================

setInterval(()=>{

if(
document.getElementById(
"main-content"
).style.display==="block"
){

confetti({

particleCount:25,

spread:80,

origin:{
x:Math.random(),
y:Math.random()*0.6
}

});

}

},9000);