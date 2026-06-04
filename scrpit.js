// contador animado simple
const counters = document.querySelectorAll(".count");

counters.forEach(counter => {
let target = +counter.innerText;
let count = 0;

let interval = setInterval(() => {
count += Math.ceil(target / 100);

if(count >= target){
counter.innerText = target;
clearInterval(interval);
} else {
counter.innerText = count;
}
}, 30);
});

// efecto navbar scroll
window.addEventListener("scroll", () => {
const nav = document.querySelector(".navbar");

if(window.scrollY > 50){
nav.style.background = "#020617";
} else {
nav.style.background = "#0f172a";
}
});