<?php
//Auteur: Willow
//functie demo kortingspercentage
$prijs = 200;
$korting = 20; //kortingspercentage

// bereken de prijs
$uitkomst = $prijs - ($prijs * $korting / 100);

// Print de prijs met korting
echo "De prijs $prijs met korting $korting: $uitkomst<br>";
?>