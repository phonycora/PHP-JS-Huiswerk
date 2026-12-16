<?php
// Auteur: Willow Tarmond
// Functie: Telefoon kopen

$spaargeld = 600;
$telefoonprijs = 1000;
$tekort = $telefoonprijs - $spaargeld;

if ($tekort > 250) {
    echo "Je kunt beter een baantje zoeken. Je komt " . $tekort . " euro tekort.";
} elseif ($tekort > 0) {
    echo "Je bent er bijna. Je komt " . $tekort . " euro tekort.";
} elseif ($tekort === 0) {
    echo "Je hebt precies genoeg spaargeld voor de telefoon.";
} else {
    $over = abs($tekort);
    echo "Je kunt de telefoon kopen en houdt " . $over . " euro over voor een hoesje.";
}

?>
