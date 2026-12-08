/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)






// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...

// 1. Frontend: Click → scale animatie (hint: transform scale) 
const frontend = document.querySelector (".frontend");

frontend.addEventListener("click", function () {

  frontend.classList.toggle("scaled");
});

// 3. &: Click → translate animatie (hint: translate) //
const and = document.querySelector (".and");

and.addEventListener("click", function () {

  and.classList.toggle("moved");
});

// 4. Development: Double click → shake animatie //
const shake = document.querySelector(".development");

shake.addEventListener("dblclick", function () {
  shake.classList.add("shake");
});

shake.addEventListener("animationend", function () {
  shake.classList.remove("shake");
});

// 5. Sprint 5: Focus → kleuren animatie //
const sprint = document.querySelector(".sprint");

sprint.addEventListener("focus", function () {
  sprint.classList.toggle("colored");
});