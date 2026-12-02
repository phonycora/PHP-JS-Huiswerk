<?php
// Auteur: Willow Tarmond
// Functie: Opdracht 4-4

// Oude prijs van het artikel.
$oudePrijs = 100;

// Bepaal het juiste percentage op basis van de oude prijs.
if ($oudePrijs > 150) {
    $percentage = 19;
} elseif ($oudePrijs < 55) {
    $percentage = 11;
} else {
    $percentage = 16;
}

// Bereken de nieuwe prijs.
$nieuwePrijs = $oudePrijs * (1 + $percentage / 100);

echo "Oude prijs: € " . $oudePrijs
    . ". Na verhoging van " . $percentage
    . "% is de prijs: € " . $nieuwePrijs;
?>