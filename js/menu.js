// =====================================================
// Menu burger : ouvrir et fermer se fait en CSS (case à cocher).
// Ce petit script ne sert qu'à REFERMER le menu :
// - quand on clique sur un lien (ex. « À propos » sur l'accueil :
//   la page ne se recharge pas, le menu resterait ouvert par-dessus) ;
// - quand on appuie sur la touche Échap.
// =====================================================

const caseMenu = document.getElementById("menu-case");

// Chaque lien du menu décoche la case quand on clique dessus
document.querySelectorAll(".menu a").forEach(function (lien) {
    lien.addEventListener("click", function () {
        caseMenu.checked = false;
    });
});

// La touche Échap referme aussi le menu
document.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Escape") {
        caseMenu.checked = false;
    }
});
