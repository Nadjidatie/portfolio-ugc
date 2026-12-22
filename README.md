# Portfolio UGC de Nadjidatie

Site bilingue (français et anglais) fait avec React, Vite et GSAP.

## Voir le site sur mon ordinateur

```
npm install      (une seule fois)
npm run dev
```

Ouvre ensuite l'adresse affichée dans le terminal.

## Où se trouve quoi

| Dossier ou fichier | Contenu |
|---|---|
| `src/contenu/fr.js` | **tous les textes français** |
| `src/contenu/en.js` | **tous les textes anglais** (mêmes clés que `fr.js`) |
| `src/contenu/commun.js` | l'ordre des vidéos et des photos, les couleurs, l'e-mail, Instagram |
| `public/photos` | les photos, et `grand` pour la vue en plein écran |
| `public/videos` | les vidéos, avec leur image d'attente |
| `public/extraits` | les petits films muets de décor |
| `src/sections` | une section du site par fichier |
| `src/style.css` | les couleurs (tout en haut) et la mise en page |
| `reserve` | des images de l'ancien site, plus affichées |

## Ajouter une photo

1. Copie ta photo dans `a-optimiser` (JPG, PNG ou HEIC), puis lance `npm run optimiser`.
2. Dans `commun.js`, ajoute une ligne dans `photos` : `{ id: 'ma-photo', taille: 'grande', place: 'milieu' }`, et ajoute `'ma-photo'` dans `enGrand`.
3. Dans `fr.js` **et** `en.js`, ajoute sa légende dans `photos` → `liste` :

```js
'ma-photo': { titre: 'Robe rouge · Marque', alt: 'Ce que montre la photo' },
```

La photo est recadrée au centre, au format 3:4. Ton original n'est pas modifié.

## Ajouter une vidéo

1. Copie ta vidéo verticale dans `a-optimiser` (MP4 ou MOV), puis lance `npm run optimiser`.
2. Dans `commun.js`, ajoute une ligne dans `videos` : `{ id: 'ma-video', fond: 'lilas' }`.
3. Dans `fr.js` **et** `en.js`, ajoute son texte dans `videos` → `liste` :

```js
'ma-video': { titre: 'Tech', produit: 'Nom du produit', texte: 'Une phrase sur la vidéo.' },
```

Pense aussi au titre « Six vidéos, six fonds. »

## À savoir

- `npm run optimiser` a besoin de ffmpeg pour les vidéos, et d'un Mac pour les photos HEIC. Pour remplacer un fichier du même nom : `npm run optimiser -- --remplacer`.
- Le contenu de `a-optimiser` n'est jamais mis en ligne.
- Chaque modification envoyée sur la branche `main` met le site public à jour.

## Musique de fond

`public/musique.m4a` vient de « Late Night R&B Song - Let Me Say It Tonight », d'OpenMindAudio, téléchargée sur Pixabay (n° 614321, licence de contenu Pixabay). Elle commence à 12,8 s et ses deux bouts sont en fondu pour que la boucle soit douce :

`ffmpeg -ss 12.8 -t 158 -i chanson.mp3 -map 0:a:0 -af "afade=t=in:d=1.5,afade=t=out:st=155.5:d=2.5" -c:a aac -b:a 96k -movflags +faststart public/musique.m4a`

Le volume se règle dans `src/musique.js` (`NIVEAU`).
