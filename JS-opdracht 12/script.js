function Multiply() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    document.getElementById("antwoord").textContent = getal1 * getal2;
}

function Divide() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    var antwoordElement = document.getElementById("antwoord");

    if (getal2 === 0) {
        antwoordElement.textContent = "Delen door 0 kan niet.";
    } else {
        antwoordElement.textContent = getal1 / getal2;
    }
}

function Sum() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    document.getElementById("antwoord").textContent = getal1 + getal2;
}

function Minus() {
    var getal1 = Number(document.getElementById("getal1").value);
    var getal2 = Number(document.getElementById("getal2").value);
    document.getElementById("antwoord").textContent = getal1 - getal2;
}