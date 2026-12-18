<?php
// Auteur: Willow Tarmond
// Functie: Houdt het totale aantal bezoeken bij met een cookie.

$aantalBezoeken = isset($_COOKIE['aantal_bezoeken']) && filter_var($_COOKIE['aantal_bezoeken'], FILTER_VALIDATE_INT) !== false
    ? (int) $_COOKIE['aantal_bezoeken'] + 1
    : 1;

setcookie('aantal_bezoeken', (string) $aantalBezoeken, time() + (365 * 24 * 60 * 60), '/');

echo 'Je hebt deze pagina in totaal ' . $aantalBezoeken . ' keer bezocht.';
?>
