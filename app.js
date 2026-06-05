// ==========================
// CONTADORES ANIMADOS
// ==========================

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

```
const updateCounter = () => {

    const target = +counter.getAttribute('data-target');

    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){

        counter.innerText = Math.ceil(current + increment);

        setTimeout(updateCounter, 20);

    }else{

        counter.innerText = target.toLocaleString();

    }

}

updateCounter();
```

});

// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

window.addEventListener('scroll', () => {

```
const navbar = document.querySelector('.navbar');

if(window.scrollY > 80){

    navbar.style.background = "rgba(2,6,23,.98)";
    navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.35)";

}else{

    navbar.style.background = "rgba(5,8,22,.9)";
    navbar.style.boxShadow = "none";

}
```

});

// ==========================
// ANIMACIONES AL HACER SCROLL
// ==========================

const observer = new IntersectionObserver((entries)=>{

```
entries.forEach(entry => {

    if(entry.isIntersecting){

        entry.target.classList.add("show");

    }

});
```

},{
threshold:0.15
});

const hiddenElements = document.querySelectorAll(
".service-card, .testimonial-card, .stat-card, .gallery-grid img"
);

hiddenElements.forEach((el)=>{
el.classList.add("hidden");
observer.observe(el);
});

// ==========================
// EFECTO PARALLAX HERO
// ==========================

window.addEventListener('scroll', ()=>{

```
const hero = document.querySelector('.hero');

let scroll = window.pageYOffset;

hero.style.backgroundPositionY = scroll * 0.4 + "px";
```

});

// ==========================
// BOTONES EFECTO RIPPLE
// ==========================

const buttons = document.querySelectorAll(
'.btn-primary, .btn-secondary, .btn-nav'
);

buttons.forEach(btn => {

```
btn.addEventListener('mouseenter', () => {

    btn.style.transform = "translateY(-5px) scale(1.03)";

});

btn.addEventListener('mouseleave', () => {

    btn.style.transform = "translateY(0) scale(1)";

});
```

});

// ==========================
// APARICIÓN SUAVE DEL HERO
// ==========================

window.addEventListener('load', ()=>{

```
const heroContent = document.querySelector('.hero-content');

heroContent.style.opacity = "1";

heroContent.style.transform = "translateY(0px)";
```

});

// ==========================
// TEXTO DINÁMICO HERO
// ==========================

const texts = [
"Tu Vehículo Merece un Tratamiento Premium",
"Brillo, Protección y Elegancia",
"Expertos en Detailing Automotriz"
];

let index = 0;

const heroTitle = document.querySelector('.hero h1');

setInterval(()=>{

```
index++;

if(index >= texts.length){
    index = 0;
}

heroTitle.style.opacity = "0";

setTimeout(()=>{

    heroTitle.innerText = texts[index];

    heroTitle.style.opacity = "1";

},400);
```

},5000);

// ==========================
// BOTÓN WHATSAPP PULSANTE
// ==========================

const whatsapp = document.querySelector('.whatsapp-float');

setInterval(()=>{

```
whatsapp.style.transform = "scale(1.1)";

setTimeout(()=>{

    whatsapp.style.transform = "scale(1)";

},500);
```

},2500);
