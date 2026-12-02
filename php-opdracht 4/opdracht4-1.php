<?php
// Auteur: Willow Tarmond
// Functie: opdracht 4-1

$uur = (int) date("G");

if ($uur >= 6 && $uur < 12) {
    echo "Het is ochtend.";
} elseif ($uur >= 12 && $uur < 18) {
    echo "Het is middag.";
} elseif ($uur >= 18) {
    echo "Het is avond.";
} else {
    echo "Het is nacht.";
}
?>