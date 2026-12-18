<?php
// Auteur: Willow Tarmond
// Functie: Houdt bij hoe vaak deze pagina tijdens de browsersessie is bezocht.

session_start();

$aantalBezoeken = isset($_SESSION['aantal_bezoeken'])
    ? $_SESSION['aantal_bezoeken'] + 1
    : 1;
$_SESSION['aantal_bezoeken'] = $aantalBezoeken;

echo 'Je hebt deze pagina ' . $aantalBezoeken . ' keer bezocht tijdens deze sessie.';
?>
