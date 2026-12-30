// =====================================================
// Menu burger : ouvrir et fermer se fait en CSS (case à cocher).
// Ce petit script sert à :
// - REFERMER le menu quand on clique sur un lien (ex. « À propos » sur l'accueil :
//   la page ne se recharge pas, le menu resterait ouvert par-dessus),
//   quand on appuie sur la touche Échap, ou quand l'écran devient large ;
// - empêcher la touche Tab d'aller dans la page cachée derrière le menu ouvert.
// =====================================================

const caseMenu = document.getElementById("menu-case");
const pageDerriere = document.querySelectorAll("main, footer");

// inert : tant que le menu est ouvert, la page derrière est ignorée
// par le clavier et par les lecteurs d'écran
function bloquerPage() {
    pageDerriere.forEach(function (partie) {
        partie.inert = caseMenu.checked;
    });
}

function fermerMenu() {
    caseMenu.checked = false;
    bloquerPage();
}

caseMenu.addEventListener("change", bloquerPage);
bloquerPage(); // au chargement : le navigateur peut avoir gardé la case cochée

// Chaque lien du menu referme le menu quand on clique dessus
document.querySelectorAll(".menu a").forEach(function (lien) {
    lien.addEventListener("click", fermerMenu);
});

// La touche Échap referme aussi le menu, et le focus revient sur l'icône
document.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Escape" && caseMenu.checked) {
        fermerMenu();
        caseMenu.focus();
    }
});

// Au-dessus de 960 px, il n'y a plus de menu burger (même limite que dans le CSS)
window.matchMedia("(max-width: 960px)").addEventListener("change", fermerMenu);
