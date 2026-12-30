// =====================================================
// Messages d'erreur du formulaire de contact
// Les messages sont écrits dans le HTML (en français ou en arabe), cachés
// par l'attribut hidden : ce script ne fait que les montrer ou les cacher.
// Sans JavaScript, le navigateur affiche ses propres messages (attribut required).
// =====================================================

const formulaire = document.querySelector(".formulaire");
const champsObligatoires = formulaire.querySelectorAll("[required]");

// On remplace les bulles du navigateur par nos messages
formulaire.noValidate = true;

// Vérifie un champ, montre ou cache son message, et répond vrai s'il est correct
function verifierChamp(champ) {
    const message = document.getElementById("erreur-" + champ.id);
    const correct = champ.checkValidity(); // règles du HTML : required, type="email"

    message.hidden = correct;
    if (correct) {
        champ.removeAttribute("aria-invalid");
        champ.removeAttribute("aria-describedby");
    } else {
        // Pour les lecteurs d'écran : le champ est en erreur, et voici son message
        champ.setAttribute("aria-invalid", "true");
        champ.setAttribute("aria-describedby", message.id);
    }
    return correct;
}

// À l'envoi : on vérifie tout, et on va au premier champ à corriger
formulaire.addEventListener("submit", function (evenement) {
    let premierFaux = null;
    champsObligatoires.forEach(function (champ) {
        if (!verifierChamp(champ) && !premierFaux) {
            premierFaux = champ;
        }
    });

    if (premierFaux) {
        evenement.preventDefault(); // le message n'est pas envoyé
        premierFaux.focus();
    }
});

// Pendant la correction, l'erreur disparaît dès que le champ est bon
champsObligatoires.forEach(function (champ) {
    champ.addEventListener("input", function () {
        if (champ.getAttribute("aria-invalid") === "true") {
            verifierChamp(champ);
        }
    });
});
