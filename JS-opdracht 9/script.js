let budget = 100;
let product = 60;

document.getElementById("saldo").innerHTML 

if (budget >= product) {
    document.getElementById("saldo").innerHTML = "Je hebt genoeg geld om dit product te kopen!";
    document.getElementById("saldo").style.color = "green";
} else {
    document.getElementById("saldo").innerHTML = "Je hebt niet genoeg geld om dit product te kopen!";
    document.getElementById("saldo").style.color = "red";
}
