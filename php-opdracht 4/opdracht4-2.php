<?php
// Auteur: Willow Tarmond
// Functie: opdracht 4-2

$uur = (int) date("G");

echo match (true) {
    $uur >= 6 && $uur < 12 => "Het is ochtend.",
    $uur >= 12 && $uur < 18 => "Het is middag.",
    $uur >= 18 => "Het is avond.",
    default => "Het is nacht.",
};
?>