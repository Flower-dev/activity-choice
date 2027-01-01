# Le Petit Créneau

Un carnet d'idées local pour répondre à la question « Qu'est-ce qu'on fait ? ».
Les activités sont enregistrées dans le `localStorage` du navigateur, ajoutées via un formulaire, puis filtrées et triées pour trouver le bon créneau. C'est aussi une PWA installable qui fonctionne hors ligne.

## Lancer le projet

Aucune dépendance ni étape de build.

- **Le plus simple :** ouvrir `index.html` dans un navigateur récent. Les polices sont embarquées dans `assets/fonts/fonts.css`, donc le carnet fonctionne aussi en `file://`. L'installation en PWA et le cache hors ligne nécessitent en revanche `http://localhost` ou HTTPS.
- **Avec un serveur local :**

  ```bash
  python3 -m http.server 4173
  ```

  Puis ouvrir <http://localhost:4173>.

## Déploiement sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` vérifie les fichiers (syntaxe JavaScript, manifeste, liste de pré-cache du service worker) puis publie le site sur GitHub Pages à chaque push sur `main`, ou manuellement depuis l'onglet **Actions**.

1. Dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
2. Pousser sur `main` : le site est publié sur `https://<compte>.github.io/<dépôt>/`.

Tous les chemins sont relatifs : l'application fonctionne dans un sous-dossier de GitHub Pages, avec le service worker, le mode hors ligne et l'installation PWA (HTTPS fourni par Pages).

## Fonctionnalités

- **La pioche** : un ticket met en avant une activité. Le bouton « Choisir pour moi » tire une idée au hasard parmi les activités qui correspondent aux filtres. Quand ce bouton n'est pas visible (avant d'avoir fait défiler la page ou plus bas dans la liste), un bouton flottant « Choisir pour moi » reste à portée de main : il lance le tirage et ramène automatiquement le ticket à l'écran.
- **Filtrer par moment** : `Tout`, `Maintenant` (à faire sur un coup de tête) ou `À prévoir` (à réserver, organiser ou planifier).
- **Filtrer par saison** : Toutes, Printemps, Été, Automne, Hiver. Les activités « Toute l'année » restent disponibles dans chaque saison.
- **Filtrer par type** : Bouger, Se poser, Créer, Sortir, Partager, Cuisiner.
- **Filtrer avec qui** : Tous, En solo, En couple, Entre amis. Une activité peut convenir à plusieurs compagnies (par exemple « En solo · En couple ») ou à toutes (« Peu importe »).
- **Filtrer par durée** : moins de 30 min, 30 min à 1 h, 1 h à 2 h, plus de 2 h.
- **Trier** : ajout récent, durée croissante/décroissante, saison, type, avec qui, « À faire maintenant d'abord » ou « À prévoir d'abord ».
- **Ajouter, modifier, supprimer** : formulaire avec validation (titre, description facultative, type, durée en minutes avec raccourcis, saisons multiples, compagnie, moment). La suppression est annulable depuis la notification.
- **Carnet local** : les activités sont conservées dans le navigateur sous la clé `le-petit-creneau.activities.v1`. Les filtres et le tri en cours sont mémorisés séparément (`le-petit-creneau.view.v1`) pour retrouver sa vue au rechargement. Le lien « Revenir au carnet de départ » restaure les 23 idées d'origine après confirmation.
- **Sur mobile** : la pioche et son bouton « Choisir pour moi » tiennent dans le premier écran, les filtres se replient derrière un bouton « Filtres » (avec le nombre de filtres actifs), et les actions des cartes sont agrandies pour le pouce. En paysage, l'en-tête et la pioche se compactent pour rester utilisables.
- **PWA installable et hors ligne** : un manifeste (`manifest.webmanifest`) et des icônes permettent d'installer l'application sur l'écran d'accueil ; un service worker (`sw.js`) met en cache l'interface pour qu'elle s'ouvre même sans réseau. Quand le navigateur propose l'installation, un bouton « Installer l'application » apparaît dans le pied de page. Sur iOS, l'installation se fait via Partager → « Sur l'écran d'accueil ».
- **Confort** : interface responsive, navigation clavier, focus visible, annonces aux lecteurs d'écran et respect de `prefers-reduced-motion`.

Au premier lancement, la vue affiche les activités « À faire maintenant » de la saison en cours. Le bouton « Tout afficher » retire les filtres ; une fois tous les filtres retirés, il devient « Revenir aux filtres de départ » et permet de retrouver cette vue de départ (maintenant + saison en cours).

## Structure

```text
.
├── index.html                  # structure de la page et des deux <dialog>
├── styles.css                  # identité visuelle et responsive
├── app.js                      # état, stockage local, filtres, tri, formulaire
├── manifest.webmanifest        # métadonnées PWA (nom, couleurs, icônes)
├── sw.js                       # service worker : cache de l'interface hors ligne
├── README.md
└── assets/
    ├── favicon.svg
    ├── icons/                  # icônes PWA (192, 512, maskable, Apple Touch)
    └── fonts/
        ├── fonts.css           # @font-face avec WOFF2 embarqués en data URI
        ├── *.woff2             # sources des polices
        └── licenses/           # licences OFL 1.1
```

## Personnaliser

Les couleurs de l'interface sont centralisées dans les variables `:root` de `styles.css` (papier, encre, accents) et dans `TYPES` pour les couleurs des activités.

Les données et libellés se trouvent principalement dans `app.js` :

- `TYPES` : libellés, couleurs et icônes des types d'activité.
- `SEASONS` : libellés et ordre des saisons.
- `COMPANIONS` : libellés, contexte et icônes des compagnies (`solo`, `couple`, `amis`, `all`).
- `SEED_ACTIVITIES` : les 23 idées proposées au départ.
- `DURATION_FILTERS`, `SORT_OPTIONS` : options de durée et de tri.

Pour changer de clé de stockage ou repartir d'un carnet vierge, modifiez `STORAGE_KEY` et `VIEW_KEY` (ou supprimez ces clés dans les outils de développement du navigateur).

Pour publier une mise à jour de l'application, incrémentez `CACHE_VERSION` dans `sw.js` : le service worker remplacera l'ancien cache hors ligne par le nouveau.

Format d'une activité enregistrée :

```json
{
  "id": "seed-chocolat",
  "title": "Préparer un chocolat chaud",
  "description": "Faites fondre le chocolat doucement…",
  "type": "cuisiner",
  "duration": 20,
  "seasons": ["hiver"],
  "companions": ["solo", "couple"],
  "moment": "now",
  "createdAt": 1798826000000
}
```

`moment` vaut `now` (à faire maintenant) ou `plan` (à prévoir). `seasons` contient une ou plusieurs valeurs parmi `printemps`, `ete`, `automne`, `hiver`, ou `["all"]` pour « Toute l'année ». `companions` contient une ou plusieurs valeurs parmi `solo`, `couple`, `amis`, ou `["all"]` pour « Peu importe ». `duration` est exprimée en minutes (5 à 720).

Les carnets enregistrés avant l'ajout de `companions` sont migrés automatiquement au chargement : les idées d'origine retrouvent leurs tags, et les activités ajoutées sans cette information deviennent « Peu importe ».

Les nouvelles idées du carnet de départ (comme l'atelier de peinture sur céramique) sont ajoutées une seule fois aux carnets existants grâce à `SEED_VERSION_KEY` / `CURRENT_SEED_VERSION` dans `app.js` : les activités personnalisées sont conservées et une idée supprimée par l'utilisateur ne revient pas.

## Crédits

Polices : Bricolage Grotesque, Instrument Sans et DM Mono, distribuées sous SIL Open Font License 1.1 (voir `assets/fonts/licenses/`). Le reste du projet est autonome, sans bibliothèque externe.
