// =====================================================
// Mode clair / mode sombre
// Ce script est chargé dans le <head>, AVANT la feuille de style et
// sans "defer" : il choisit le mode avant que la page s'affiche.
// Sinon on verrait la page dans le mauvais mode pendant un instant (le « flash »).
// =====================================================

// Le réglage de l'ordinateur : vrai si la personne préfère le mode clair
const systemeClair = window.matchMedia("(prefers-color-scheme: light)");

// Quel mode utiliser ?
// 1. Celui que la personne a choisi avec le bouton (retenu dans localStorage)
// 2. Sinon, celui de l'ordinateur
function modeDeDepart() {
    const choix = localStorage.getItem("theme");
    if (choix === "clair" || choix === "sombre") {
        return choix;
    }
    return systemeClair.matches ? "clair" : "sombre";
}

// Applique un mode : met data-theme="clair" ou "sombre" sur la balise <html>.
// Le CSS change alors les valeurs de ses variables de couleur.
function appliquerMode(mode) {
    document.documentElement.setAttribute("data-theme", mode);

    // Le texte lu par les lecteurs d'écran dit ce que fera le bouton,
    // en français ou en arabe selon la langue de la page (lang="ar" sur <html>)
    const bouton = document.querySelector(".theme-bouton");
    if (bouton) {
        const enArabe = document.documentElement.lang === "ar";
        let texte;
        if (mode === "clair") {
            texte = enArabe ? "التبديل إلى الوضع الداكن" : "Passer en mode sombre";
        } else {
            texte = enArabe ? "التبديل إلى الوضع الفاتح" : "Passer en mode clair";
        }
        bouton.setAttribute("aria-label", texte);
        bouton.setAttribute("title", texte);
    }
}

// Tout de suite, avant l'affichage de la page
appliquerMode(modeDeDepart());

// Quand la page est chargée, on fait marcher le bouton soleil/lune
document.addEventListener("DOMContentLoaded", function () {
    const bouton = document.querySelector(".theme-bouton");
    appliquerMode(modeDeDepart()); // met à jour le texte du bouton

    bouton.addEventListener("click", function () {
        // On passe au mode inverse du mode actuel
        const actuel = document.documentElement.getAttribute("data-theme");
        const nouveau = actuel === "clair" ? "sombre" : "clair";

        localStorage.setItem("theme", nouveau); // on retient le choix
        appliquerMode(nouveau);
    });
});

// Si on change le réglage de l'ordinateur pendant que la page est ouverte,
// le site suit, mais seulement si la personne n'a rien choisi avec le bouton
systemeClair.addEventListener("change", function () {
    if (!localStorage.getItem("theme")) {
        appliquerMode(modeDeDepart());
    }
});
