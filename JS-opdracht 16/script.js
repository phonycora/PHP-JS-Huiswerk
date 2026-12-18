const winkelmandje = ["Bananen", "Whiskey", "Chips", "Bonen", "Aardappelen"];

const aantalProductenResultaat = document.getElementById("oefening1Resultaat");
const alleProductenResultaat = document.getElementById("oefening2Resultaat");
const vierdeProductResultaat = document.getElementById("oefening3Resultaat");
const kopieResultaat = document.getElementById("oefening4Resultaat");
const toevoegenResultaat = document.getElementById("oefening5Resultaat");
const voorwaardeResultaat = document.getElementById("oefening6Resultaat");
const dropResultaat = document.getElementById("oefening7Resultaat");
const joinResultaat = document.getElementById("oefening8Resultaat");
const spliceResultaat = document.getElementById("oefening9Resultaat");
const sorteerResultaat = document.getElementById("oefening10Resultaat");
const extraResultaat = document.getElementById("extraResultaat");

const nieuwProductInvoer = document.getElementById("nieuwProduct");
const teVerwijderenProductInvoer = document.getElementById("teVerwijderenProduct");
const toevoegenKnop = document.getElementById("productToevoegen");
const verwijderenKnop = document.getElementById("productVerwijderen");
const leegmakenKnop = document.getElementById("winkelmandjeLeegmaken");

function maakProductenlijstZonderJoin(producten) {
    let productenTekst = "";

    for (let index = 0; index < producten.length; index++) {
        if (index > 0) {
            productenTekst += ", ";
        }

        productenTekst += producten[index];
    }

    return productenTekst;
}

function werkInteractieveResultatenBij() {
    const productenTekst = maakProductenlijstZonderJoin(winkelmandje);

    aantalProductenResultaat.innerText =
        `Je hebt ${winkelmandje.length} producten in je winkelmandje.`;
    alleProductenResultaat.innerText = `Uw producten zijn: ${productenTekst}.`;
    toevoegenResultaat.innerText = `Uw winkelmandje bevat nu: ${productenTekst}.`;

    if (winkelmandje.length > 1) {
        voorwaardeResultaat.innerText = `Uw producten zijn: ${productenTekst}.`;
    } else {
        voorwaardeResultaat.innerText = "U heeft niet genoeg producten om te tonen.";
    }

    if (winkelmandje.length > 4 && winkelmandje[4] === "Drop") {
        dropResultaat.innerText = `Uw producten zijn: ${productenTekst}.`;
    } else {
        dropResultaat.innerText = "U heeft geen Drop in uw winkelmandje.";
    }

    joinResultaat.innerText = `Uw producten zijn: ${winkelmandje.join(", ")}.`;
}

function addProduct() {
    const productNaam = nieuwProductInvoer.value.trim();

    if (productNaam === "") {
        toevoegenResultaat.innerText = "Voer eerst een productnaam in.";
        return;
    }

    winkelmandje.push(productNaam);
    nieuwProductInvoer.value = "";
    werkInteractieveResultatenBij();
}

function verwijderProduct() {
    const productNaam = teVerwijderenProductInvoer.value.trim();

    if (productNaam === "") {
        extraResultaat.innerText = "Voer een productnaam in om te verwijderen.";
        return;
    }

    const productIndex = winkelmandje.indexOf(productNaam);

    if (productIndex === -1) {
        extraResultaat.innerText = `${productNaam} staat niet in uw winkelmandje.`;
        return;
    }

    winkelmandje.splice(productIndex, 1);
    teVerwijderenProductInvoer.value = "";
    werkInteractieveResultatenBij();
    extraResultaat.innerText = `${productNaam} is uit uw winkelmandje verwijderd.`;
}

function maakWinkelmandjeLeeg() {
    winkelmandje.length = 0;
    werkInteractieveResultatenBij();
    extraResultaat.innerText = "Uw winkelmandje is leeggemaakt.";
}

const vierdeProduct = winkelmandje[3];
vierdeProductResultaat.innerText =
    `${vierdeProduct} staat op de vierde plek in uw winkelmandje.`;

const aangepasteKopie = [...winkelmandje];
aangepasteKopie[1] = "Bier";
kopieResultaat.innerText =
    `Origineel: ${maakProductenlijstZonderJoin(winkelmandje)}.\n` +
    `Aangepast: ${maakProductenlijstZonderJoin(aangepasteKopie)}.`;

const winkelmandjeVoorVerwijderen = [...winkelmandje];
const productenVoorVerwijderen = maakProductenlijstZonderJoin(winkelmandjeVoorVerwijderen);
winkelmandjeVoorVerwijderen.splice(0, 2);
const productenNaVerwijderen = maakProductenlijstZonderJoin(winkelmandjeVoorVerwijderen);
spliceResultaat.innerText =
    `Voor splice(): ${productenVoorVerwijderen}.\n` +
    `Na splice(): ${productenNaVerwijderen}.`;

const gesorteerdWinkelmandje = [...winkelmandje].sort();
sorteerResultaat.innerText =
    `Uw producten op alfabetische volgorde: ${maakProductenlijstZonderJoin(gesorteerdWinkelmandje)}.`;

toevoegenKnop.addEventListener("click", addProduct);
verwijderenKnop.addEventListener("click", verwijderProduct);
leegmakenKnop.addEventListener("click", maakWinkelmandjeLeeg);

werkInteractieveResultatenBij();