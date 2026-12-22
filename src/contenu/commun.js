// ─────────────────────────────────────────────────────────────
//  CE QUI NE CHANGE PAS D'UNE LANGUE À L'AUTRE :
//  coordonnées, fichiers, ordre d'affichage, couleurs des fonds.
//  Les textes sont dans fr.js et en.js (mêmes clés dans les deux).
// ─────────────────────────────────────────────────────────────

export const nom = 'Nadjidatie'
export const email = 'houssounynadjidatie@gmail.com'
export const instagram = 'https://www.instagram.com/nyx.l23/'
export const pseudo = '@nyx.l23'

// Ordre des vidéos. « id » = nom du fichier dans public/videos, sans .mp4.
// fond : platre, dragee, cerise, beurre, lilas, citron, peche ou marron.
export const videos = [
  { id: 'skincare-garnier', fond: 'beurre' },
  { id: 'haircare-routine-boucles', fond: 'lilas' },
  { id: 'beaute-levres', fond: 'cerise' },
  { id: 'unboxing-fonds', fond: 'citron' },
  { id: 'haircare-serum-aromazone', fond: 'peche' },
  { id: 'lifestyle-sac-marron', fond: 'marron' },
]

// Ordre des photos. « id » = nom du fichier dans public/photos, sans .webp.
// taille : grande, moyenne ou petite. place : haut, milieu ou bas.
export const photos = [
  { chapitre: 'produits' },
  { id: 'parfum-cherry-crush', taille: 'grande', place: 'milieu' },
  { id: 'serum-aromazone', taille: 'moyenne', place: 'bas' },
  { id: 'skincare', taille: 'petite', place: 'haut' },
  { id: 'garnier', taille: 'grande', place: 'milieu' },
  { id: 'petit-dej', taille: 'moyenne', place: 'haut' },
  { chapitre: 'tenues' },
  { id: 'haut-bordeaux', taille: 'grande', place: 'milieu' },
  { id: 'tenue-bhv-bershka', taille: 'petite', place: 'bas' },
  { id: 'manteau-marron', taille: 'moyenne', place: 'haut' },
  { id: 'pull-raye', taille: 'moyenne', place: 'bas' },
  { id: 'doudoune-noire', taille: 'grande', place: 'milieu' },
]
// Photos qui existent aussi en très grand dans public/photos/grand.
export const enGrand = ['parfum-cherry-crush', 'serum-aromazone', 'skincare', 'garnier', 'petit-dej', 'doudoune-noire', 'pull-raye', 'haut-bordeaux']

// extrait : un petit film de public/extraits, ou photo : une image de public/photos.
export const services = [
  { id: 'ugc', fond: 'dragee', extrait: 'boucles' },
  { id: 'demo', fond: 'beurre', extrait: 'creme' },
  { id: 'esthetique', fond: 'peche', extrait: 'goutte' },
  { id: 'photo', fond: 'cerise', photo: 'parfum-cherry-crush' },
  { id: 'unboxing', fond: 'citron', extrait: 'colis' },
  { id: 'routine', fond: 'lilas', extrait: 'douche' },
  { id: 'lifestyle', fond: 'prune', extrait: 'sac' },
]

export const etapes = [
  { fond: 'beurre', film: 'film-skincare-garnier' },
  { fond: 'lilas', film: 'film-unboxing-fonds' },
  { fond: 'cerise', film: 'film-beaute-levres' },
  { fond: 'citron', film: 'film-haircare-serum-aromazone' },
  { fond: 'peche', film: 'film-haircare-routine-boucles' },
]

export const photoAccueil = 'accueil-beige'
export const portrait = 'portrait-qui-suis-je'
export const outils = ['iphone', 'trepied', 'microphone', 'led', 'fonds', 'decoration', 'claude']
