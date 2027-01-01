# FR Thé – Site vitrine

Site vitrine de **SARL FR Thé Import-Export**, société algérienne de négoce et d'import-export installée à Chéraga (Alger). Elle importe du café vert, du thé et de la levure.

Projet réalisé par **Mohamed Ferdjani**, étudiant en 1re année à la CODA.

- **Site :** <https://fr-the.com>
- **Dépôt :** <https://github.com/Mohamed667-DEV/fr-the>
- **Vidéo :** [Voir la vidéo de présentation](https://drive.google.com/file/d/1peEIhzcSsMi-K85iNudupMQWfy4EyV9e/view?usp=sharing)

![Aperçu du site : le logo FR Thé et les trois produits, café vert, thé et levure](image/apercu.jpg)

## Sommaire

- [Pages](#pages)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Voir le site sur son ordinateur](#voir-le-site-sur-son-ordinateur)
- [Arborescence](#arborescence)
- [Respect des normes](#respect-des-normes)
- [Prompts utilisés](#prompts-utilisés)

## Pages

Chaque page existe en français et en arabe (dossier `ar/`).

| Page | Contenu |
|---|---|
| `index.html` | Accueil : produits, présentation, activités, savoir-faire, origines, contact |
| `produits.html` | Les 3 produits : thé vert Timimoune Rahma, café vert Vélo, levure Fabao |
| `contact.html` | Formulaire, coordonnées et carte |
| `merci.html` | Confirmation après l'envoi du formulaire |
| `mentions-legales.html` | Éditeur, réalisation, hébergeur, crédits |
| `confidentialite.html` | Données collectées, destinataires, droits, cookies |

## Fonctionnalités

- **Deux langues :** français, et arabe écrit de droite à gauche.
- **Mode clair et mode sombre :** le site suit le réglage de l'ordinateur ; un bouton permet de changer, et le choix est retenu.
- **Adapté à tous les écrans :** ordinateur, tablette et téléphone, avec un menu burger.
- **Choix du produit** sur l'accueil, sans JavaScript.
- **Carte animée** du trajet de la Chine jusqu'à Alger, dessinée en SVG.
- **Formulaire de contact** avec des messages d'erreur dans la langue de la page.
- **Google Maps au clic :** rien n'est envoyé à Google Maps avant.
- **Animations discrètes,** coupées si le visiteur a demandé moins d'animations dans son système.

## Technologies

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure des pages |
| CSS3 | Mise en forme : variables, Grid, Flexbox, animations |
| JavaScript | 6 petits scripts commentés, sans librairie |
| SVG | Icônes et carte |
| WebP et WOFF2 | Images et polices légères |
| [Web3Forms](https://web3forms.com) | Transforme le formulaire en email |
| OVH et Cloudflare | Hébergement et protection du site |
| Git et GitHub | Historique du projet |
| Claude (IA) | Aide au développement, voir [Prompts utilisés](#prompts-utilisés) |

## Voir le site sur son ordinateur

Aucune installation n'est nécessaire : télécharger le dépôt, puis ouvrir `index.html` dans un navigateur.

## Arborescence

```text
fr-the/
├── index.html               Accueil
├── produits.html            Les 3 produits
├── contact.html             Formulaire et carte
├── merci.html               Confirmation d'envoi
├── mentions-legales.html    Mentions légales
├── confidentialite.html     Politique de confidentialité
├── ar/                      Les 6 mêmes pages en arabe
├── css/
│   └── style.css            Toute la mise en forme, avec un sommaire en haut
├── js/
│   ├── theme.js             Mode clair ou sombre
│   ├── chargement.js        Écran de chargement
│   ├── menu.js              Fermeture du menu burger
│   ├── inclinaison.js       Cartes qui s'inclinent vers la souris
│   ├── formulaire.js        Messages d'erreur du formulaire
│   └── carte.js             Google Maps chargé au clic
├── fonts/                   Polices WOFF2 et leurs licences
├── image/                   Logos, produits, icônes et image d'aperçu
├── sitemap.xml              Liste des pages pour les moteurs de recherche
├── .gitignore               Fichiers à ne pas envoyer sur GitHub
└── README.md                Ce fichier
```

## Respect des normes

### Validation W3C

- Les 12 pages HTML sont validées sans erreur ni avertissement, avec le moteur officiel du validateur (Nu Html Checker).
- La structure (HTML) est séparée de la mise en forme (CSS) : aucun attribut `style` ni `onclick` dans le HTML.
- Un seul `h1` par page, et des titres dans l'ordre.
- Le validateur CSS signale encore 14 erreurs. Elles viennent toutes des animations au défilement (`animation-timeline`, `animation-range`, `view-timeline-name`), un module récent du W3C qu'il ne connaît pas encore. Les navigateurs qui ne le gèrent pas ignorent ces règles.

### Accessibilité

Le site a été audité et corrigé en visant le niveau AA du WCAG, sur lequel s'appuie le RGAA. L'outil axe-core ne trouve aucune erreur, en mode clair comme en mode sombre.

- Contrastes d'au moins 4,5 pour le texte et 3 pour le grand texte.
- Navigation au clavier, avec un contour de focus bien visible et un lien « Aller au contenu ».
- Textes alternatifs, noms clairs pour les boutons et les liens.
- Erreurs du formulaire écrites en toutes lettres, jamais signalées par la couleur seule.

Limite connue : les animations s'arrêtent avec le réglage du système, mais il n'y a pas encore de bouton « Pause » sur la page.

### Légal

- Mentions légales et politique de confidentialité, dans les deux langues.
- Case d'accord obligatoire dans le formulaire, avec un lien vers la politique de confidentialité.
- Aucun cookie de suivi ; Cloudflare peut déposer un cookie de sécurité, expliqué sur le site.
- Les informations non publiées sont indiquées « Information communiquée sur demande ».

### Référencement

- Un titre par page, et une description sur chaque page destinée aux moteurs de recherche.
- Balises `canonical` et `hreflang`, qui relient les versions française et arabe.
- Données structurées schema.org sur l'accueil français, et `sitemap.xml` de 10 pages.
- Pages « merci » exclues des résultats de recherche (`noindex`).
- Aperçu de lien pour les réseaux sociaux (Open Graph).

### Performances et écoconception

| Page d'accueil | Avant | Après |
|---|---|---|
| Poids total | 2 219 Ko | **301 Ko (−86 %)** |
| Dont images | 2 120 Ko | 202 Ko |
| Requêtes vers Google | 3 | 0 |

*Mesuré dans Chrome le 30 décembre 2026, page parcourue en entier, textes compressés (gzip).*

- Images en WebP, chargées seulement quand on s'en approche.
- Polices hébergées sur le site, sans Google Fonts.
- Google Maps chargé seulement si le visiteur le demande.

## Prompts utilisés

Ce site a été réalisé avec l'aide de l'intelligence artificielle Claude. Voici les prompts envoyés, dans l'ordre chronologique et regroupés par thème.

### Avec Claude Code

Les textes sont recopiés tels quels, sauf l'email de l'entreprise et le nom d'un lieu voisin, remplacés par des crochets. Les envois en double sont regroupés.

#### Premières corrections et règles du projet

*11 décembre 2026*

**1. Le formulaire ne s'affiche pas correctement**\
→ Les liens « Contact » mènent enfin à la page du formulaire, et celui-ci a reçu son style.

<details>
<summary>Lire le prompt</summary>

```text
le caude il a un probleme alors que j ai fait yn formulaire pour le site mais il s affiche pas gere ca
```

</details>

**2. Vérifier la page produits**\
→ Vérification des 4 pages : rien à corriger sur la page produits, mais la page « merci » a reçu le style qui lui manquait.

<details>
<summary>Lire le prompt</summary>

```text
la meme chose verifier ici
```

</details>

**3. Vérifier la feuille de style**\
→ Vérification de `style.css` : aucune erreur trouvée.

<details>
<summary>Lire le prompt</summary>

```text
et ici
```

</details>

**4. Vérifier la page contact**\
→ Vérification de `contact.html` : aucune erreur trouvée.

<details>
<summary>Lire le prompt</summary>

```text
meme ici
```

</details>

**5. Ajouter le favicon**\
→ L'icône du site est ajoutée aux 4 pages.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute dans le <head> des 4 pages HTML, sous <title>, les liens vers le favicon : image/favicon.ico, image/favicon.png et image/apple-touch-icon.png (apple-touch-icon).
```

</details>

**6. Fixer les règles du projet**\
→ Les règles sont posées pour toute la suite : 3 couleurs du logo, peu de JavaScript, aucune information inventée.

<details>
<summary>Lire le prompt</summary>

```text
Contexte du projet : c'est le site vitrine de SARL FR Thé import export (Cheraga, Alger), un projet scolaire en HTML/CSS que je dois savoir expliquer à ma prof.
Fichiers : index.html, produits.html, contact.html, merci.html, css/style.css, image/.
Règles pour toutes mes demandes :
- Garde uniquement les 3 couleurs du logo (déjà dans :root : --noir #151a16, --vert #4a6350, --vert-clair #8fae7c) et leurs nuances.
- Le moins de JavaScript possible ; si tu en mets, du JavaScript simple, sans librairie, commenté en français.
- Commente le CSS en français.
- N'invente aucune information sur l'entreprise (pas de chiffres, d'années, de clients ou d'avis inventés).
- Garde le site responsive et respecte prefers-reduced-motion.
- Ne fais pas de git push sans me demander.
Lis les fichiers pour comprendre le style actuel, puis attends ma première demande.
```

</details>

#### Design et animations

*11 décembre 2026*

**7. Section « Notre savoir-faire »**\
→ Une section montre les 3 étapes (importation, conditionnement, emballage), avec des icônes SVG et une ligne qui les relie.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute sur index.html, entre « Nos activités » et le bloc vers les produits, une section « Notre savoir-faire » avec id="savoir-faire".
Elle montre les 3 étapes réelles de l'entreprise : 01 Importation, 02 Conditionnement, 03 Emballage, chacune avec une phrase courte basée uniquement sur ce qui est déjà écrit sur le site.
Style : dans l'esprit du site (fond sombre, gros numéros, étiquette verte), avec une ligne qui relie les 3 étapes et une icône simple en SVG pour chacune. Sur mobile, les étapes passent les unes sous les autres.
Les étapes apparaissent l'une après l'autre quand on fait défiler la page.
Ajoute aussi un lien « Savoir-faire » dans le menu des 4 pages.
```

</details>

**8. Animations**\
→ Titre mot par mot, reflet sur les boutons, ligne sous les liens, cartes qui s'inclinent ; les chiffres animés ont été retirés ensuite avec l'ancien texte.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute des animations au site, en CSS si possible :
- Le titre principal de l'accueil apparaît mot par mot au chargement.
- Les chiffres « 4 » et « 3 » de la section À propos comptent depuis 0 quand ils apparaissent (avec @property en CSS si possible).
- Un léger effet de brillance qui passe sur les boutons verts au survol.
- Les liens du menu ont une ligne verte qui se dessine en dessous au survol.
- Les cartes d'activités s'inclinent légèrement vers la souris au survol (simple, sans librairie).
Tout doit rester fluide, discret et désactivé avec prefers-reduced-motion. Explique-moi en 2 lignes chaque animation pour que je puisse la présenter.
```

</details>

**9. Mode clair et mode sombre**\
→ Le site suit le réglage de l'ordinateur, et un bouton soleil/lune retient le choix du visiteur.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute un mode clair en plus du mode sombre actuel.
- Le site suit automatiquement le réglage de l'ordinateur (prefers-color-scheme).
- Un bouton soleil/lune dans le header permet de changer de mode, et le choix est retenu (localStorage).
- Mode clair : fond crème très clair, texte #151a16, vert #4a6350 pour les titres et accents. Le header, le footer, les cartes et le formulaire doivent rester beaux et lisibles dans les deux modes.
- Fais-le avec des variables CSS (une classe ou un attribut sur <html> qui change les valeurs de :root), pour que ce soit simple à expliquer.
- Évite le flash blanc au chargement.
Applique-le aux 4 pages.
```

</details>

#### Version arabe et mobile

*11 décembre 2026*

**10. Version arabe**\
→ 4 pages en arabe, écrites de droite à gauche, et un sélecteur FR | ع.

<details>
<summary>Lire le prompt</summary>

```text
Crée une version arabe du site dans un dossier ar/ : ar/index.html, ar/produits.html, ar/contact.html, ar/merci.html.
- lang="ar" et dir="rtl" sur <html>, la mise en page inversée de droite à gauche (utilise des propriétés logiques comme margin-inline-start là où c'est nécessaire).
- Une police arabe Google Fonts lisible (par exemple Cairo ou Tajawal) pour les textes arabes.
- Traduis fidèlement les textes français existants, sans rien ajouter.
- Les chemins vers css/ et image/ doivent marcher depuis le dossier ar/ (../css/style.css, ../image/...).
- Ajoute dans le header de toutes les pages un sélecteur FR | ع qui mène à la même page dans l'autre langue.
- Le formulaire arabe envoie aussi à FormSubmit, avec _next vers https://mohamed667-dev.github.io/fr-the/ar/merci.html.
À la fin, donne-moi la liste des textes traduits pour que je les fasse vérifier par quelqu'un qui parle arabe.
```

FormSubmit a ensuite été remplacé par Web3Forms (service hors ligne depuis fin décembre 2026).

</details>

**11. Mobile et menu burger**\
→ Pages vérifiées à 360 et 390 px, et menu plein écran sur téléphone, fait en CSS.

<details>
<summary>Lire le prompt</summary>

```text
Vérifie que les 4 pages (et la version arabe) s'affichent bien sur mobile, en largeur 360px et 390px : rien ne doit dépasser horizontalement, et les textes et boutons doivent être lisibles.
Sur mobile, remplace le menu par un menu burger (icône ☰) qui s'ouvre en plein écran, fait en CSS si possible, et pense aussi au bouton mode clair/sombre et au sélecteur de langue.
```

</details>

**12. Correction de l'en-tête**\
→ En-tête sur une seule ligne, logo plus grand, et un numéro de version sur les fichiers pour éviter l'ancien CSS gardé par le navigateur.

<details>
<summary>Lire le prompt</summary>

```text
Le header est cassé sur la version en ligne (https://mohamed667-dev.github.io/fr-the/produits.html), en grand écran :
1. Le mot "Menu" et une case à cocher blanche du menu burger s'affichent sur ordinateur. Le burger, sa case et son label doivent être complètement cachés au-dessus de 960px, et la case doit toujours rester invisible (on clique sur le label).
2. Le bouton mode clair/sombre s'affiche comme un petit rectangle blanc sans style : donne-lui un vrai style (bouton rond avec une icône soleil/lune en SVG, aux couleurs du site).
3. Sur ordinateur, tout doit tenir sur UNE ligne : logo à gauche, liens au centre, puis à droite FR | ع, le bouton de thème et "Nous contacter". Le header ne doit pas dépasser environ 75px de haut.
4. Le header cache le haut du produit sur produits.html : corrige le scroll-padding-top et la hauteur des sections .scene pour qu'elles correspondent à la vraie hauteur du header.
5. Le logo est trop petit : affiche logo-horizontal.png à environ 48px de haut, sans fond blanc autour si possible.
Vérifie que le header est identique et correct sur les 4 pages françaises ET les 4 pages arabes, en largeurs 1440px, 1024px, 768px et 390px, en mode sombre et en mode clair. Si un fichier CSS ou HTML n'est pas à jour sur une page, corrige-le. Montre-moi ce que tu as changé.
```

</details>

#### Contenu de l'entreprise

*11 décembre 2026*

**13. Siège à Chéraga, production à Rouiba**\
→ 7 phrases corrigées en français et en arabe, et « Adresse » devient « Siège social ».

<details>
<summary>Lire le prompt</summary>

```text
Correction d'information sur l'entreprise, à appliquer partout (pages françaises ET arabes) :
- Le siège social de SARL FR Thé est à Cheraga (Cité Kaouche, lot 17, Cheraga, Alger).
- Le conditionnement et l'emballage se font dans l'unité de production de Rouiba, pas à Cheraga.

1. Sur produits.html, remplace « conditionné et emballé par SARL FR Thé à Cheraga » par « conditionné et emballé par SARL FR Thé dans son unité de production de Rouiba ».
2. Cherche dans tous les fichiers HTML (y compris ar/ et la section Savoir-faire) chaque phrase qui dit ou laisse entendre que le conditionnement ou l'emballage se fait à Cheraga, et corrige-la. Cheraga reste correct quand il s'agit du siège ou de l'adresse de contact.
3. Dans la section Contact, renomme « Adresse » en « Siège social ». N'ajoute pas l'adresse de Rouiba tant que je ne te l'ai pas donnée.
4. Fais la même chose dans la version arabe (المقر الاجتماعي pour le siège, وحدة الإنتاج بالرويبة pour la production).
Montre-moi la liste des phrases modifiées.
```

</details>

**14. Correction du café vert Vélo**\
→ Rien à modifier : la correction était déjà faite par le prompt précédent.

<details>
<summary>Lire le prompt</summary>

```text
Correction d'une seule information, uniquement pour le café vert Vélo :
Sur produits.html, dans la fiche du café vert, remplace « conditionné et emballé par SARL FR Thé à Cheraga » par « conditionné et emballé par SARL FR Thé dans son unité de production de Rouiba ».
Fais la même correction dans ar/produits.html (وحدة الإنتاج بالرويبة).
Ne modifie rien d'autre : les autres produits, la section Savoir-faire, l'adresse de contact et le siège à Cheraga restent comme ils sont.
Montre-moi la phrase modifiée dans chaque fichier.
```

</details>

**15. Nouvelle section « À propos »**\
→ Le texte officiel remplace l'ancien, avec 3 cartes numérotées ; la dernière phrase attend sa fin. (Prompt envoyé plusieurs fois : une première version était coupée.)

<details>
<summary>Lire le prompt</summary>

```text
Remplace la section « À propos » de index.html par la nouvelle présentation officielle de l'entreprise ci-dessous. Utilise ce texte tel quel, sans rien inventer ni ajouter.

Texte :
"SARL FR Thé Import-Export est une société algérienne de négoce et d'import-export, implantée à Chéraga, Alger, spécialisée dans le commerce de produits alimentaires et de matières premières.

Notre activité repose sur plusieurs axes stratégiques :
- Négoce et import-export : importation et commercialisation de café vert, de thé et de diverses matières premières alimentaires.
- Torréfaction et conditionnement du café : transformation du café vert par torréfaction, puis conditionnement et emballage destinés à la commercialisation.
- Importation de levure boulangère : approvisionnement du marché algérien en levure destinée aux professionnels de la boulangerie, avec l'ambition de contribuer à couvrir une partie des besoins des boulangeries à travers le territoire national.

Grâce à la diversité de ses activités et à ses relations avec des fournisseurs internationaux, SARL FR Thé Import-Export contribue à l'approvisionnement du marché algérien et au [FIN DE LA PHRASE]."

Mise en page, dans le style actuel du site :
1. À gauche, le grand titre de la section. À droite, le premier paragraphe en introduction.
2. En dessous, les 3 axes stratégiques sous forme de 3 cartes numérotées (01, 02, 03), avec pour chacune un titre court (Négoce et import-export / Torréfaction et conditionnement / Levure boulangère), sa description, et une petite icône SVG simple.
3. Le dernier paragraphe (« Grâce à la diversité… ») en conclusion sous les cartes, mis en valeur.
4. Supprime les anciens chiffres « 4 familles de produits » et « 3 étapes », qui ne correspondent plus.
5. Mets à jour la balise <meta name="description"> de index.html avec une phrase courte tirée de ce texte.
6. Fais la même chose dans ar/index.html avec une traduction arabe fidèle, et donne-moi la traduction pour que je la fasse vérifier.
7. Vérifie le rendu sur mobile et en mode clair.
Ne modifie pas la section « Nos activités » pour l'instant.
```

</details>

**16. Section « Nos origines »**\
→ Une carte SVG montre le trajet animé de la Chine jusqu'à Alger.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute sur index.html une section « Nos origines » (id="origines"), placée juste avant le bloc qui mène vers la page Produits.

Contenu, sans rien inventer :
- Étiquette « Nos origines », titre « De la Chine jusqu'en Algérie. », une phrase courte : « Nos produits sont sélectionnés auprès de fournisseurs internationaux, puis acheminés jusqu'en Algérie. »
- Une carte en SVG directement dans le HTML, simplifiée et stylisée (pas d'image externe), qui montre la zone Afrique du Nord – Europe – Asie, avec les pays en points ou en formes discrètes aux couleurs du site.
- Deux points mis en valeur : l'Algérie (Alger, siège de l'entreprise) et la Chine.
- Une ligne courbe en pointillés, animée, qui part de la Chine et arrive à Alger, avec un petit point qui se déplace le long du trajet (animateMotion ou CSS).
- Le point de la Chine a un effet de pulsation.
- À côté de la carte, une carte d'info : « Chine — Thé vert (Timimoune Rahma) ».
- N'ajoute AUCUN autre pays : je n'ai que la Chine pour l'instant. Écris le code pour que je puisse facilement ajouter un pays plus tard (commentaire en français qui explique comment).
- Responsive (la carte passe au-dessus du texte sur mobile), beau en mode sombre et en mode clair, animations coupées avec prefers-reduced-motion.
Fais la même section dans ar/index.html, traduite en arabe.
```

</details>

#### Carte et page contact

*11 décembre 2026*

**17. Ajouter Google Maps**\
→ Une carte et un bouton « Itinéraire » sont ajoutés ; Google ne trouvait pas l'adresse exacte.

<details>
<summary>Lire le prompt</summary>

```text
Sur contact.html (et ar/contact.html), ajoute une carte Google Maps qui montre le siège de l'entreprise : Cité Kaouche, lot 17, Chéraga, Alger, Algérie.
- Utilise une iframe Google Maps sans clé API : src="https://www.google.com/maps?q=Cité+Kaouche+lot+17+Chéraga+Alger+Algérie&output=embed", avec loading="lazy", title="Plan d'accès au siège de SARL FR Thé à Chéraga" et allowfullscreen.
- Place-la sous les coordonnées et le formulaire, sur toute la largeur, dans un cadre arrondi avec la bordure du site. Hauteur d'environ 420px (300px sur mobile).
- Ajoute en dessous un bouton « Itinéraire vers notre bureau ↗ » qui ouvre https://www.google.com/maps/dir/?api=1&destination=Cité+Kaouche+lot+17+Chéraga+Alger+Algérie dans un nouvel onglet (target="_blank" rel="noopener").
- En mode sombre, assombris légèrement la carte avec un filtre CSS pour qu'elle s'accorde au site, sans la rendre illisible.
```

</details>

**18. Changer le repère de la carte**\
→ La carte pointe vers un lieu voisin que Google trouve précisément.

<details>
<summary>Lire le prompt</summary>

```text
Sur contact.html et ar/contact.html, change la position de la carte Google Maps et du bouton Itinéraire pour qu'ils pointent vers « [repère voisin], Chéraga, Alger » :
- src de l'iframe : https://www.google.com/maps?q=[repère+voisin]+Chéraga+Alger&output=embed
- lien du bouton Itinéraire : https://www.google.com/maps/dir/?api=1&destination=[repère+voisin]+Chéraga+Alger
Ne change rien d'autre (l'adresse affichée dans les coordonnées reste la même).
```

</details>

**19. Bloc « Nous trouver »**\
→ La grande carte devient un bloc en 2 colonnes, avec un filtre pour le mode sombre.

<details>
<summary>Lire le prompt</summary>

```text
Sur contact.html et ar/contact.html, restyle la carte Google Maps, qui est trop grande :
1. Crée un bloc « Nous trouver » en 2 colonnes, dans une carte arrondie avec la bordure et le fond des autres cartes du site (max-width identique au reste de la page) :
   - À gauche (environ 40 %) : étiquette verte « Nous trouver », titre « Notre bureau à Chéraga », l'adresse et les horaires (reprends ceux de la page), puis deux boutons : « Itinéraire ↗ » (bouton plein, lien itinéraire actuel) et « Ouvrir dans Google Maps » (bouton contour, lien vers https://www.google.com/maps/search/?api=1&query=[repère+voisin]+Chéraga+Alger). Les deux s'ouvrent dans un nouvel onglet avec rel="noopener".
   - À droite (environ 60 %) : l'iframe de la carte, hauteur 320px, coins arrondis, sans bordure.
2. En mode sombre, applique à l'iframe : filter: invert(90%) hue-rotate(180deg) saturate(0.6) brightness(0.95); pour obtenir une carte sombre assortie au site. Au survol, adoucis le filtre progressivement (transition). En mode clair, pas de filtre, ou juste un léger grayscale(0.2).
3. Ajoute un petit badge rond avec une icône de repère SVG verte au-dessus du titre « Notre bureau à Chéraga ».
4. Sur mobile (sous 768px) : les 2 colonnes passent l'une sous l'autre, la carte au-dessus, avec une hauteur de 240px.
5. Supprime l'ancien gros bouton « Itinéraire vers notre bureau » qui était sous la carte.
Vérifie le rendu en 1440px et 390px, en mode sombre et clair.
```

</details>

#### Partage, chargement et effets

*11 et 14 décembre 2026*

**20. Aperçu de lien**\
→ Balises Open Graph et Twitter sur toutes les pages, pour afficher une image quand on partage le site.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute les balises d'aperçu de lien (Open Graph et Twitter) dans le <head> de toutes les pages, françaises et arabes.
L'image est déjà dans image/apercu.jpg (1200x630). Les URL doivent être ABSOLUES :
- og:image et twitter:image : https://mohamed667-dev.github.io/fr-the/image/apercu.jpg
- og:image:width 1200, og:image:height 630, og:image:alt « SARL FR Thé : café vert, thé et levure »
- og:url : l'adresse complète de chaque page (ex. https://mohamed667-dev.github.io/fr-the/produits.html, et /ar/... pour l'arabe)
- og:type website, og:site_name « FR Thé », og:locale fr_FR (ar_DZ pour les pages arabes)
- og:title et og:description : reprends le <title> et la <meta name="description"> de chaque page
- twitter:card summary_large_image
Ajoute un commentaire en français qui explique à quoi servent ces balises.
```

</details>

**21. Écran de chargement**\
→ Logo et barre verte à la première page de la visite, 2,5 secondes au maximum.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute un écran de chargement élégant sur toutes les pages (françaises et arabes) :
- Un fond plein écran de la couleur du site (#151a16 en mode sombre, la couleur de fond claire en mode clair).
- Au centre, le logo qui apparaît en fondu avec un léger zoom, et en dessous une fine barre verte (#8fae7c) qui se remplit de gauche à droite.
- L'écran disparaît en fondu dès que la page est chargée (événement load), et au bout de 2,5 secondes maximum même si une image tarde.
- Il ne s'affiche qu'à la PREMIÈRE visite de la session (sessionStorage) : quand on passe d'une page à l'autre, il ne revient pas.
- Sans JavaScript, ou avec prefers-reduced-motion, il ne doit jamais bloquer la page.
- JavaScript minimal, dans un fichier js/ séparé, commenté en français.
Explique-moi en 3 lignes comment ça marche, pour que je puisse le présenter.
```

</details>

**22. Curseur personnalisé**\
→ Un rond et un anneau verts suivaient la souris.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute un curseur personnalisé sur toutes les pages (françaises et arabes), uniquement sur ordinateur :
- Un petit rond vert plein (#8fae7c, environ 8px) qui suit exactement la souris, et un anneau plus grand (environ 36px, bordure verte fine, fond transparent) qui le suit avec un léger retard fluide.
- Au survol d'un lien, d'un bouton, d'un label, des onglets produits ou d'un paquet produit : l'anneau grossit (environ 64px) et se remplit légèrement de vert (fond vert transparent). Le petit rond disparaît.
- Au clic : l'anneau se rétracte brièvement.
- Dans les champs du formulaire (input, textarea, select), le curseur personnalisé se cache et on garde le curseur texte normal.
- Le curseur disparaît quand la souris sort de la fenêtre.
- Le rond et l'anneau ont pointer-events: none (ils ne doivent jamais gêner les clics), un z-index au-dessus de tout, et utilisent transform (translate3d) avec requestAnimationFrame pour rester fluides.
- Uniquement avec @media (hover: hover) and (pointer: fine) : rien sur téléphone ou tablette tactile.
- Avec prefers-reduced-motion : l'anneau suit sans retard, sans animation de taille.
- Les couleurs restent lisibles en mode sombre ET en mode clair.
- JavaScript minimal, dans un fichier js/curseur.js séparé, commenté en français. Le CSS du curseur dans style.css avec une section commentée.
Explique-moi en 3 lignes comment ça marche, pour que je puisse le présenter.
```

</details>

**23. Supprimer le curseur personnalisé**\
→ L'effet précédent est entièrement retiré : essai non retenu.

<details>
<summary>Lire le prompt</summary>

```text
Supprime complètement le curseur personnalisé, sur toutes les pages (françaises et arabes) :
- supprime le fichier js/curseur.js ;
- enlève la balise <script> qui le charge dans chaque page HTML ;
- enlève toute la section CSS du curseur dans style.css, et tout cursor: none ajouté pour lui ;
- supprime les éléments HTML du rond et de l'anneau s'il y en a.
Le curseur normal du navigateur doit revenir partout. Ne touche à rien d'autre.
```

</details>

**24. Effet de profondeur au défilement**\
→ Parallaxe en CSS seulement, sur l'accueil et la page produits.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute un effet de profondeur (parallaxe) au défilement, en CSS uniquement, avec les animations liées au défilement (animation-timeline: scroll() / view()) :

Accueil (index.html, bannière du haut) :
- Le grand mot « FR THÉ » en fond descend LENTEMENT quand on fait défiler vers le bas (il paraît loin).
- Le produit affiché remonte un peu PLUS VITE que la page (il paraît proche).
- Le texte de la bannière s'estompe doucement en remontant.

Page Produits (chaque section .scene) :
- Le paquet monte légèrement pendant que la section traverse l'écran.
- La phrase en italique de droite bouge un peu moins vite que le reste.
- Le compteur 01 / 03 reste presque immobile.

Règles importantes :
- Les paquets ont déjà une animation « flotte » sur transform : pour la parallaxe, utilise la propriété séparée translate (pas transform), pour que les deux effets s'additionnent sans se casser.
- Mets tout dans @supports (animation-timeline: scroll()) : dans les navigateurs qui ne le gèrent pas, la page reste simplement statique.
- Effets discrets (quelques dizaines de pixels au maximum), et plus faibles sur mobile.
- Aucun débordement horizontal (pas de barre de défilement de gauche à droite).
- Désactivé avec prefers-reduced-motion.
- Même chose pour les pages arabes.
- CSS dans une section commentée en français dans style.css.
Explique-moi en 3 lignes comment ça marche, pour que je puisse le présenter.
```

</details>

#### Nom de domaine

*14 décembre 2026*

**25. Passage à fr-the.com**\
→ 26 adresses remplacées, et une balise `canonical` sur chaque page.

<details>
<summary>Lire le prompt</summary>

```text
Le site a maintenant un nom de domaine : https://fr-the.com
Remplace partout l'ancienne adresse https://mohamed667-dev.github.io/fr-the par https://fr-the.com, dans toutes les pages françaises et arabes, et dans tous les autres fichiers (sitemap, etc.) :
- les balises og:url, og:image et twitter:image ;
- le champ caché _next du formulaire FormSubmit dans contact.html (https://fr-the.com/merci.html) et ar/contact.html (https://fr-the.com/ar/merci.html) ;
- tout autre lien absolu vers l'ancienne adresse.
Ajoute aussi une balise <link rel="canonical"> avec l'adresse fr-the.com de chaque page.
Ne supprime surtout pas le fichier CNAME à la racine du projet.
À la fin, cherche « github.io » dans tout le projet et montre-moi qu'il n'en reste plus.
```

FormSubmit a ensuite été remplacé par Web3Forms (service hors ligne depuis fin décembre 2026).

</details>

**26. Fichier .gitignore**\
→ Les archives `.zip` ne sont plus envoyées sur GitHub.

<details>
<summary>Lire le prompt</summary>

```text
Non, ne crée pas de fichier CNAME : fr-the.com est hébergé chez OVH. Ajoute seulement *.zip dans un fichier .gitignore.
```

</details>

#### Respect des normes

*30 décembre 2026*

**27. Validation W3C et CSS ordonné**\
→ Styles en ligne déplacés dans `style.css`, feuille rangée en 8 parties avec un sommaire, HTML sans erreur.

<details>
<summary>Lire le prompt</summary>

```text
Prépare le site pour une évaluation scolaire (critères : validation W3C, HTML bien structuré, CSS ordonné, structure séparée de la mise en forme).
1. Vérifie toutes les pages HTML (FR et AR) selon les règles du validateur W3C (https://validator.w3.org) et corrige toutes les erreurs et avertissements : balises mal fermées, attributs invalides, id en double, titres dans le désordre (h1 puis h2 puis h3, un seul h1 par page), etc.
2. Déplace tous les attributs style="..." du HTML vers style.css, avec des classes. Plus aucun style en ligne, plus aucun onclick dans le HTML.
3. Range style.css : un sommaire commenté en haut, puis des sections dans un ordre logique (variables, base, composants, pages, mode clair, animations, responsive). Supprime les règles CSS qui ne servent plus. Vérifie aussi le CSS avec le validateur CSS du W3C.
4. Ne change pas l'apparence du site.
Donne-moi la liste des corrections faites, page par page.
```

</details>

**28. Audit d'accessibilité**\
→ Contrastes, focus au clavier, lien « Aller au contenu » et messages d'erreur du formulaire.

<details>
<summary>Lire le prompt</summary>

```text
Fais un audit d'accessibilité de toutes les pages (FR et AR), selon le RGAA et le WCAG niveau AA, et corrige :
- contrastes suffisants du texte, en mode sombre ET en mode clair ;
- texte alternatif pertinent sur chaque image (alt="" pour les images décoratives) ;
- tous les boutons et liens compréhensibles hors contexte (aria-label si besoin, par exemple pour le bouton thème, le menu burger et le retour en haut) ;
- navigation complète au clavier (Tab), avec un contour de focus bien visible ;
- un lien « Aller au contenu » invisible en haut de chaque page, qui apparaît au focus ;
- champs du formulaire avec labels, messages d'erreur clairs, autocomplete ;
- l'iframe Google Maps avec un title.
Donne-moi la liste des corrections, et ce que je peux dire à l'oral sur l'accessibilité.
```

</details>

**29. Performances et écoconception**\
→ Accueil réduit de 2,2 Mo à 0,3 Mo : images WebP, polices locales, carte chargée au clic.

<details>
<summary>Lire le prompt</summary>

```text
Améliore les performances et l'écoconception du site (FR et AR) :
1. Convertis les images produits et les autres images lourdes en WebP (garde la transparence), avec une largeur adaptée à leur affichage. Garde les anciens fichiers seulement s'ils servent encore (apercu.jpg reste en JPG pour l'aperçu de lien). Ajoute width, height, loading="lazy" (sauf l'image du haut de l'accueil) et decoding="async".
2. Google Maps : ne charge plus l'iframe directement. Affiche à la place une image ou un bloc « Afficher la carte », et ne charge l'iframe qu'au clic (moins de données, et pas de traceurs Google tant que la personne n'a pas cliqué).
3. Polices : télécharge les polices utilisées (en woff2, uniquement les graisses utilisées) dans un dossier fonts/ et charge-les avec @font-face et font-display: swap, au lieu de Google Fonts.
4. Ajoute defer aux scripts qui peuvent l'avoir, sans casser le mode clair/sombre ni l'écran de chargement.
5. Donne-moi la taille totale de la page d'accueil avant et après, et ce que je peux dire à l'oral sur l'écoconception.
```

</details>

**30. Pages légales**\
→ Mentions légales et politique de confidentialité, en français et en arabe.

<details>
<summary>Lire le prompt</summary>

```text
Ajoute la partie légale du site :
1. Une page mentions-legales.html (et ar/mentions-legales.html) avec : éditeur du site (SARL FR Thé Import-Export, Cité Kaouche, lot 17, Chéraga, Alger, Algérie, email [email de l'entreprise]), réalisation du site (Mohamed Ferdjani, étudiant à la CODA, projet scolaire), hébergeur (OVH, avec son adresse officielle), crédits des images. Mets [À COMPLÉTER] pour les informations que tu ne connais pas (registre du commerce, NIF, responsable de publication) : n'invente rien.
2. Une page confidentialite.html (et AR) qui explique : quelles données le formulaire collecte, pourquoi, qui les reçoit (FormSubmit puis la boîte mail de l'entreprise), combien de temps elles sont gardées [À COMPLÉTER], comment demander leur suppression, et que le site n'utilise pas de cookies de suivi (vérifie que c'est vrai). Mentionne aussi Google Maps (chargé seulement au clic) et Cloudflare.
3. Dans le formulaire, fais un lien vers confidentialite.html dans la case d'accord.
4. Ajoute ces deux liens dans le footer de toutes les pages, et ajoute-les au sitemap.xml.
```

FormSubmit a ensuite été remplacé par Web3Forms (service hors ligne depuis fin décembre 2026).

</details>

**31. Fusion du référencement**\
→ Le référencement du site en ligne est recopié dans le projet, sans perdre les autres modifications.

<details>
<summary>Lire le prompt</summary>

```text
Oui, recopie dans mon dossier tout le référencement présent sur le site en ligne fr-the.com (titres, canonical, hreflang, données structurées, noindex sur les pages merci, sitemap), en le fusionnant avec tes nouvelles modifications, sans rien perdre des deux côtés.
Exception : ne crée pas de robots.txt dans le dossier, celui du site en ligne est généré automatiquement par Cloudflare.
Ensuite, compare chaque page de mon dossier avec la version en ligne et dis-moi s'il reste une différence que tu n'expliques pas.
```

</details>

**32. Ce fichier README**\
→ Le README que vous lisez.

<details>
<summary>Lire le prompt</summary>

```text
Crée un fichier README.md à la racine du projet, en français et bien présenté. Il contient :
1. Le titre et une présentation : site vitrine de SARL FR Thé Import-Export (Chéraga, Alger), projet de Mohamed Ferdjani, 1re année à la CODA.
2. Les liens : site https://fr-the.com, dépôt https://github.com/Mohamed667-DEV/fr-the, et « Vidéo : [LIEN À AJOUTER] ».
3. Une capture (image/apercu.jpg).
4. Les pages et les fonctionnalités du site.
5. Les technologies utilisées.
6. L'arborescence des fichiers, expliquée.
7. Une section « Respect des normes » : ce qui a été fait pour la validation W3C, l'accessibilité, le légal, le référencement, les performances et l'écoconception.
8. Une section « Prompts utilisés » : lis l'historique de mes conversations avec toi pour ce projet (dans ~/.claude/projects/), et liste dans l'ordre chronologique les prompts que j'ai envoyés, regroupés par thème, avec une phrase sur ce que chaque prompt a produit. Ensuite, ajoute le contenu du fichier prompts-claude-ai.md que je vais mettre à la racine (puis supprime ce fichier).
9. Aucun mot de passe, aucune clé, aucune information privée.
```

</details>

### Avec Claude.ai

Conversation de travail avec Claude sur claude.ai, en parallèle de Claude Code. Les prompts sont résumés dans l'ordre chronologique, avec le résultat obtenu.

#### 1. Présentation et mise en ligne
| Prompt | Résultat |
|---|---|
| « Refais mes slides de présentation du site FR Thé, bien structurées avec de bonnes couleurs, mets le code HTML et CSS dedans, présentation de 3 min » | Diaporama aux couleurs du logo, avec le code et un texte à dire |
| « Je veux mettre mon site en ligne avec Git, donne-moi les commandes et les étapes » | Mise en ligne sur GitHub Pages (git init, commit, push, activation de Pages) |
| « Enlève le code des slides, après les slides on va sur GitHub pour montrer le code » | Slides allégées, démonstration en direct |

#### 2. Compréhension du code
| Prompt | Résultat |
|---|---|
| « Explique-moi le code CSS pour répondre aux questions de la prof » | Explication du CSS bloc par bloc, avec des questions-réponses |
| « Explique-moi le `<head>` », « `display: flex` ça veut dire quoi », « cette ligne `<link>` », « `&copy;` », « la partie produits » | Explications ligne par ligne |
| « Comment créer un bouton pour revenir en haut » | Bouton avec ancre `#haut`, `position: fixed` et `scroll-behavior: smooth` |

#### 3. Nouveau design
| Prompt | Résultat |
|---|---|
| « Prends l'inspiration de ce site (Solara Halo, Awwwards) et booste le site au maximum, reste sur les trois couleurs du logo » | Refonte complète : thème sombre, grands titres, bandeau défilant, cartes, contact |
| « Mets Timimoune Rahma » / « Est-ce qu'on peut faire mieux » / « Mets les produits à droite et enlève le nom » | Sélecteur de produits 01 / 02 / 03 en CSS (boutons radio cachés) |
| « Est-ce qu'on peut représenter les produits comme ça (Morpho Water) » | Page Produits en vitrine plein écran, avec compteur et phrases en italique |
| « Il y a un trait blanc au milieu de la photo, enlève-le » | Recadrage CSS de la photo (`object-fit`, `aspect-ratio`) |
| « Voici les nouvelles photos » | Photos détourées en PNG transparent, ombre avec `drop-shadow` |

#### 4. Nouvelles pages et fonctionnalités
| Prompt | Résultat |
|---|---|
| « Je veux ajouter une page de formulaire où l'utilisateur peut nous contacter » | Page contact.html avec formulaire (Web3Forms) et page merci.html |
| « Ajoute le favicon » | Favicon découpé dans le logo (.ico, .png, apple-touch-icon) |
| « Ajoute une version arabe, un mode sombre et clair, des animations et notre savoir-faire : dis-moi quoi dire à Claude Code » | Prompts pour Claude Code (voir la section Claude Code) |
| « Carte d'origine (Chine) et Google Maps vers le bureau de Chéraga » | Prompts pour la carte des origines et le plan d'accès |
| « Je veux l'aperçu du lien et un écran de chargement » | Image d'aperçu 1200 × 630 et prompts Open Graph / écran de chargement |

#### 5. Corrections du contenu
| Prompt | Résultat |
|---|---|
| « Le café Vélo est emballé à Rouiba, pas à Chéraga (seulement Vélo) » | Correction ciblée de la fiche du café |
| « Voici la nouvelle présentation de l'entreprise, ajoute-la » | Nouvelle section À propos (3 axes stratégiques) |

#### 6. Domaine, référencement et serveur
| Prompt | Résultat |
|---|---|
| « Donne-moi une idée de nom de domaine pour l'entreprise » | Propositions de noms, choix de fr-the.com |
| « J'ai mis le site sur Google : il va bien afficher les bonnes infos pour le référencement ? » | Audit SEO, puis ajout de canonical, hreflang, sitemap.xml, données structurées et noindex sur les pages Merci |
| « Donne-moi seulement les fichiers mis à jour pour les dézipper sur le serveur » | Zip de mise à jour pour le serveur |

#### 7. Communication
| Prompt | Résultat |
|---|---|
| « Prépare une phrase pour envoyer le lien à la prof sur Discord » / « à l'entreprise, avec l'explication pour l'email » | Messages prêts à envoyer, avec l'explication pour recevoir les emails du formulaire |
