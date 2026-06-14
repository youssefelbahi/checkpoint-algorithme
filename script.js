function calculerTout() {
    let phrase = document.getElementById("inputPhrase").value;

    if (!phrase.endsWith('.')) {
        alert("Attention : La phrase doit obligatoirement se terminer par un point (.)");
        return;
    }

    let longueurCompteur = 0;
    let motsCompteur = 0;
    let voyellesCompteur = 0;
    const voyelles = "aeiouyAEIOUY";

    for (let i = 0; i < phrase.length; i++) {
        let caractere = phrase[i];
        longueurCompteur++;

        if (voyelles.includes(caractere)) {
            voyellesCompteur++;
        }

        if (caractere === ' ' && phrase[i + 1] !== ' ' && phrase[i + 1] !== '.') {
            motsCompteur++;
        }
    }

    if (longueurCompteur > 1) {
        motsCompteur += 1;
    }

    document.getElementById("resLongueur").innerText = longueurCompteur;
    document.getElementById("resMots").innerText = motsCompteur;
    document.getElementById("resVoyelles").innerText = voyellesCompteur;
}