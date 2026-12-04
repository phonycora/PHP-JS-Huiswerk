var productPrijs = 200;
var budget = Number(prompt("Hoeveel kost het product dat je wilt kopen?"));
var saldoElement = document.getElementById("saldo");

if (budget >= productPrijs) {
    saldoElement.textContent = "Je hebt genoeg geld om dit product te kopen!";
    saldoElement.style.color = "green";
} else {
    saldoElement.textContent = "Je hebt niet genoeg geld om dit product te kopen!";
    saldoElement.style.color = "red";
}