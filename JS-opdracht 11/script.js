var getal = 0;
var getalElement = document.getElementById("getal");
var verhoogKnop = document.getElementById("verhoog-knop");

verhoogKnop.addEventListener("click", function () {
    getal++;

    if (getal === 10) {
        getal = 0;
    }

    getalElement.textContent = getal;
});
