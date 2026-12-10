function Multiply() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    var antwoordElement = document.getElementById("antwoord");

    if (getal1 > 0 && getal2 > 0) {
        antwoordElement.textContent = getal1 * getal2;
    } else {
        antwoordElement.textContent = "het getal is te laag";
    }
}

function Divide() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    var antwoordElement = document.getElementById("antwoord");

    if (getal1 > 0 && getal2 > 0) {
        antwoordElement.textContent = getal1 / getal2;
    } else {
        antwoordElement.textContent = "het getal is te laag";
    }
}

function Sum() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    var antwoordElement = document.getElementById("antwoord");

    if (getal1 > 0 && getal2 > 0) {
        antwoordElement.textContent = getal1 + getal2;
    } else {
        antwoordElement.textContent = "het getal is te laag";
    }
}

function Minus() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    var antwoordElement = document.getElementById("antwoord");

    if (getal1 > 0 && getal2 > 0) {
        antwoordElement.textContent = getal1 - getal2;
    } else {
        antwoordElement.textContent = "het getal is te laag";
    }
}