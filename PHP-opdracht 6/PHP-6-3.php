<?php
// Auteur: Willow Tarmond
// Functie: Toont een willekeurige postcode.

$postcode = mt_rand(1000, 9999) . ' '
    . chr(mt_rand(ord('A'), ord('Z')))
    . chr(mt_rand(ord('A'), ord('Z')));

echo 'Willekeurige postcode: ' . $postcode;

?>
