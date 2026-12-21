# Portfolio UGC de Nadjidatie

Site fait avec React et Vite.

## Voir le site sur mon ordinateur

```
npm install      (une seule fois)
npm run dev
```

Ouvre ensuite l'adresse affichée dans le terminal.

## Où se trouve quoi

| Dossier ou fichier | Contenu |
|---|---|
| `public/photos` | toutes les photos |
| `public/videos` | toutes les vidéos, avec leur image d'attente |
| `src/contenu.js` | **les textes, les légendes et l'ordre** |
| `a-optimiser` | là où je dépose un nouveau fichier lourd |

## Ajouter une photo

1. Copie ta photo dans `a-optimiser` (JPG, PNG ou HEIC).
2. Lance `npm run optimiser`. Une copie légère arrive dans `public/photos`. Ton original n'est pas modifié. La photo est recadrée au centre, au format 3:4.
3. Dans `src/contenu.js`, ajoute une ligne dans `photos` → `liste` :

```js
{ fichier: 'ma-photo.webp', legende: 'Robe rouge · Marque', details: [] },
```

`details` sert aux lignes en plus : `details: ['Produit 1', 'Produit 2']`.

## Ajouter une vidéo

1. Copie ta vidéo dans `a-optimiser` (MP4 ou MOV, verticale).
2. Lance `npm run optimiser`. La vidéo légère et son image d'attente arrivent dans `public/videos`.
3. Dans `src/contenu.js`, ajoute une ligne dans `videos` → `liste`, **sans** `.mp4` :

```js
{ fichier: 'ma-video', legende: 'Skincare' },
```

## Remplacer une photo ou une vidéo

Le plus simple : ajoute la nouvelle comme ci-dessus, puis change seulement le nom après `fichier:`.

Pour garder le même nom, donne ce nom à ton fichier dans `a-optimiser`, puis lance `npm run optimiser -- --remplacer`.

Les photos des pages 1, 2 et contact se changent aussi dans `src/contenu.js`. Celles des pages 1 et 2 gardent la taille et le cadrage de Canva. La photo de la page 1 est détourée (fond transparent) : l'outil ne détoure pas, il faut le faire avant.

## Changer l'ordre ou supprimer

Déplace ou efface la ligne dans `src/contenu.js`. Les numéros 01, 02, 03… se refont tout seuls.

## À savoir

- `npm run optimiser` a besoin de ffmpeg (déjà installé sur mon Mac) pour les vidéos, et d'un Mac pour les photos HEIC.
- Vide `a-optimiser` quand tu as fini. Son contenu n'est jamais mis en ligne.
- Une fois le site sur GitHub, chaque modification envoyée sur la branche `main` met le site à jour.
