// =====================================================
// Inclinaison des cartes d'activités vers la souris
// Le CSS ne connaît pas la position de la souris :
// ce script la calcule et la donne au CSS dans deux variables,
// --rx (rotation haut/bas) et --ry (rotation gauche/droite).
// =====================================================

// Vrai si la personne a demandé moins d'animations dans son système
const moinsAnimations = window.matchMedia("(prefers-reduced-motion: reduce)");

// Inclinaison maximale, en degrés (petite, pour rester discret)
const angleMax = 6;

// On récupère toutes les cartes de la page
const cartes = document.querySelectorAll(".carte");

cartes.forEach(function (carte) {
    // Quand la souris bouge sur la carte
    carte.addEventListener("mousemove", function (evenement) {
        if (moinsAnimations.matches) {
            return; // on ne fait rien
        }

        // Taille et position de la carte dans la fenêtre
        const rect = carte.getBoundingClientRect();

        // Position de la souris dans la carte, de 0 (bord gauche/haut) à 1 (bord droit/bas)
        const x = (evenement.clientX - rect.left) / rect.width;
        const y = (evenement.clientY - rect.top) / rect.height;

        // On transforme en angle : -angleMax d'un côté, +angleMax de l'autre, 0 au centre
        const rotationY = (x - 0.5) * 2 * angleMax;
        const rotationX = (0.5 - y) * 2 * angleMax;

        // On donne les angles au CSS
        carte.style.setProperty("--rx", rotationX + "deg");
        carte.style.setProperty("--ry", rotationY + "deg");
    });

    // Quand la souris quitte la carte, elle revient à plat
    carte.addEventListener("mouseleave", function () {
        carte.style.setProperty("--rx", "0deg");
        carte.style.setProperty("--ry", "0deg");
    });
});
