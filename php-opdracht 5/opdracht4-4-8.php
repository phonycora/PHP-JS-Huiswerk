<?php
// Auteur: Willow Tarmond
// Functie: Mag je een rijbewijs? / mag je stemmen?

$leeftijd = 18;
$heeftStempas = false;

if ($leeftijd >= 16) {
    echo "Je mag een scooter rijbewijs halen.<br>";
} else {
    echo "Je bent te jong om een scooter rijbewijs te halen.<br>";
}

if ($leeftijd >= 18) {
    if ($heeftStempas) {
        echo "Je mag stemmen.";
    } else {
        echo "Je mag niet stemmen, omdat je geen stempas hebt ontvangen.";
    }
} else {
    echo "Je bent te jong om te stemmen.";
}

?>