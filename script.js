/* ==========================
   NEXOVA PREMIUM SCRIPT
========================== */

/* Pricing Toggle */

const indiaBtn = document.getElementById("indiaBtn");
const globalBtn = document.getElementById("globalBtn");

const indiaPrices = document.querySelectorAll(".india-price");
const globalPrices = document.querySelectorAll(".global-price");

if(indiaBtn && globalBtn){

indiaBtn.addEventListener("click",()=>{

indiaBtn.classList.add("active");
globalBtn.classList.remove("active");

indiaPrices.forEach(price=>{
price.style.display="block";
});

globalPrices.forEach(price=>{
price.style.display="none";
});

});

globalBtn.addEventListener("click",()=>{

globalBtn.classList.add("active");
indiaBtn.classList.remove("active");

indiaPrices.forEach(price=>{
price.style.display="none";
});

globalPrices.forEach(price=>{
price.style.display="block";
});

});

}

/* Scroll Reveal Animation */

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{
threshold:0.15
}

);

const hiddenElements = document.querySelectorAll(
".service-card,.price-card,.why-card,.process-card"
);

hiddenElements.forEach((el)=>{

el.classList.add("hidden");
observer.observe(el);

});

/* Navbar Scroll Effect */

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(navbar){

if(window.scrollY > 50){

navbar.classList.add("navbar-scroll");

}else{

navbar.classList.remove("navbar-scroll");

}

}

});

/* Active Navigation */

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop;

if(pageYOffset >= sectionTop-150){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active-link");

if(link.getAttribute("href")==="#" + current){

link.classList.add("active-link");

}

});

});

/* Smooth Scroll */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(
this.getAttribute("href")
);

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});

});

/* Page Load */

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/* Current Year */

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}

console.log("NEXOVA DIGITAL SOLUTIONS");
console.log("Website Loaded Successfully");
