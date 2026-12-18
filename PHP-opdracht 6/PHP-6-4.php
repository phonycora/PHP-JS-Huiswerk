<?php
// Auteur: Willow Tarmond
// Functie: Berekent de omtrek en oppervlakte van een cirkel.

function berekenCirkel(float $straal)
{
    $pi = 3.14;

    return [
        'omtrek' => 2 * $pi * $straal,
        'oppervlakte' => $pi * $straal * $straal,
    ];
}

$straal = 5;
$berekening = berekenCirkel($straal);

echo 'Straal: ' . $straal . '<br>';
echo 'Omtrek: ' . $berekening['omtrek'] . '<br>';
echo 'Oppervlakte: ' . $berekening['oppervlakte'];

?>
