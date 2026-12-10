<?php
// Voer hier de temperatuur en luchtvochtigheid in.
$uur = (int) date('G');
$temperatuur = 22;
$luchtvochtigheid = 60;

if ($uur >= 17 || ($temperatuur < 20 && $luchtvochtigheid < 85)) {
    echo "De airco staat uit.";
} else {
    echo "De airco staat aan.";
}
?>
