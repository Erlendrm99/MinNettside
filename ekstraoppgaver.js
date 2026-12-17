function visTekst() {
    let tekst = document.getElementById("tekstfelt").value;
    document.getElementById("resultat").textContent = tekst;
}

function leggSammen() {
    let tall1 = Number(document.getElementById("tall1").value);
    let tall2 = Number(document.getElementById("tall2").value);
    let sum = tall1 + tall2;
    document.getElementById("sumResultat").textContent = "Summen er: " + sum;
}

function endreTekst() {
    let nyTekst = "Teksten er endret!";
    document.getElementById("tekst").textContent = nyTekst;
}

function kalkuler() {
    let kalkTall1 = Number(document.getElementById("kalkTall1").value);
    let kalkTall2 = Number(document.getElementById("kalkTall2").value);
    let produkt = kalkTall1 * kalkTall2;
    document.getElementById("kalkResultat").textContent = "Produktet er: " + produkt;
}

function endreFarge() {
    let nyFarge = document.getElementById("fargeInput").value;
    document.body.style.backgroundColor = nyFarge;
}