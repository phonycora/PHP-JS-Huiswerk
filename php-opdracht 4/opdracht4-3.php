<?php
// Auteur: Willow Tarmond
// Functie: opdracht 4-3

$waarde1 = 12;
$waarde2 = 25;

if ($waarde1 > $waarde2) {
    $grootste = $waarde1;
    $kleinste = $waarde2;
} else {
    $grootste = $waarde2;
    $kleinste = $waarde1;
}

$uitslag = ($grootste * 2) + $kleinste;

echo "De uitkomst is: " . $uitslag;
?>