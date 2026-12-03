function berekenSaldo() {
    let budget = Number(document.getElementById("budget").value);
    let product = Number(document.getElementById("product").value);

    let saldoElement = document.getElementById("saldo");

    if (budget >= product) {
        saldoElement.textContent = "Je hebt genoeg geld om dit product te kopen!";
        saldoElement.style.color = "green";
    } else {
        saldoElement.textContent = "Je hebt niet genoeg geld om dit product te kopen!";
        saldoElement.style.color = "red";
    }
}

document.getElementById("btnBereken").addEventListener("click", berekenSaldo);