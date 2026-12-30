// =====================================================
// Carte Google Maps : chargée seulement au clic
// L'iframe est rangée dans une balise <template> : le navigateur ne la
// charge pas. Au clic, on la copie dans la page, à la place du bouton.
// Sans JavaScript, le lien « Ouvrir dans Google Maps » reste disponible.
// =====================================================

const cadreCarte = document.querySelector(".trouver-carte");
const boutonCarte = cadreCarte.querySelector(".carte-bouton");
const modeleCarte = cadreCarte.querySelector("template");

boutonCarte.addEventListener("click", function () {
    cadreCarte.append(modeleCarte.content.cloneNode(true));
    boutonCarte.remove();

    // Le bouton a disparu : le focus passe à la carte, pour ne pas perdre
    // les personnes qui naviguent au clavier
    cadreCarte.querySelector("iframe").focus();
});
