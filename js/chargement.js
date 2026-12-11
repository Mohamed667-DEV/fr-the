// =====================================================
// Écran de chargement (logo + barre verte)
// Ce script est chargé dans le <head>, sans "defer", pour décider
// AVANT l'affichage de la page si l'écran doit apparaître.
//
// Par défaut, le CSS cache l'écran (display: none).
// Il n'apparaît que si ce script ajoute la classe "chargement" sur <html>.
// Donc sans JavaScript, l'écran ne s'affiche jamais et ne bloque rien.
// =====================================================

// Vrai si la personne a demandé moins d'animations dans son système
const animationsReduites = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// sessionStorage garde une information jusqu'à la fermeture de l'onglet :
// si "dejaVu" existe, l'écran a déjà été montré pendant cette visite.
const ecranDejaVu = sessionStorage.getItem("dejaVu");

if (!ecranDejaVu && !animationsReduites) {
    // On retient que l'écran a été montré : il ne reviendra pas sur les autres pages
    sessionStorage.setItem("dejaVu", "oui");

    // On montre l'écran (le CSS s'en charge grâce à cette classe)
    document.documentElement.classList.add("chargement");

    // Devient vrai quand l'écran commence à disparaître
    let dejaCache = false;

    // Fait disparaître l'écran en fondu
    function cacherEcran() {
        if (dejaCache) {
            return; // déjà fait (par "load" ou par le minuteur) : on ne fait rien
        }
        dejaCache = true;

        const html = document.documentElement;
        html.classList.add("charge"); // le CSS lance le fondu (0,6 s)

        // Après le fondu, on retire les deux classes : l'écran est de nouveau caché
        setTimeout(function () {
            html.classList.remove("chargement", "charge");
        }, 600);
    }

    // 1. Dès que toute la page est chargée (images comprises)
    window.addEventListener("load", cacherEcran);

    // 2. Au plus tard après 2,5 secondes, même si une image tarde
    setTimeout(cacherEcran, 2500);
}
