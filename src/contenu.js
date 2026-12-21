// ─────────────────────────────────────────────────────────────
//  LE SEUL FICHIER À MODIFIER pour changer le contenu du site.
//
//  • L'ordre des lignes = l'ordre d'affichage.
//  • Les numéros (01, 02, 03…) se mettent tout seuls.
//  • Les fichiers sont dans public/photos et public/videos.
// ─────────────────────────────────────────────────────────────

export const accueil = {
  nom: 'Nadjidatie',
  metier: 'Créatrice UGC',
  themes: ['haircare', 'lifestyle', 'beauté', 'skincare', 'tech'],
  bouton: 'Contactez-moi',
  photo: 'accueil.webp',
  apercu: 'apercu-instagram.webp', // l'image dans le petit téléphone
}

export const quiSuisJe = {
  titre: 'Qui suis-je ?',
  infos: ['Nadjidatie', '21 ans', 'Paris'],
  textes: [
    'Bientôt diplômée d’un Bac+5 en informatique de gestion, je suis passionnée de montage vidéo et de graphisme.',
    'Je crée des contenus esthétiques et authentiques, qui mettent vos produits en valeur et respectent l’univers de votre marque.',
  ],
  photo: 'portrait-qui-suis-je.webp',
  description: 'Portrait de Nadjidatie en col roulé noir',
  // icônes possibles : iphone, trepied, microphone, led, fonds, decoration
  outils: [
    { icone: 'iphone', nom: 'iPhone' },
    { icone: 'trepied', nom: 'Trépied' },
    { icone: 'microphone', nom: 'Microphone' },
    { icone: 'led', nom: 'LED' },
    { icone: 'fonds', nom: 'Fonds de couleur' },
    { icone: 'decoration', nom: 'Décoration' },
  ],
}

// fichier : le nom SANS « .mp4 ». L'image d'attente porte le même nom en .webp.
export const videos = {
  titre: 'Mes vidéos réalisées',
  liste: [
    { fichier: 'skincare-garnier', legende: 'Skincare' },
    { fichier: 'haircare-routine-boucles', legende: 'Haircare' },
    { fichier: 'beaute-levres', legende: 'Beauté' },
    { fichier: 'unboxing-fonds', legende: 'Unboxing' },
    { fichier: 'haircare-serum-aromazone', legende: 'Haircare' },
  ],
}

// details : les lignes sous le titre. Laisser [] s'il n'y en a pas.
export const photos = {
  titre: 'Mes photos réalisées',
  liste: [
    { fichier: 'tenue-bhv-bershka.webp', legende: 'Haut BHV · Bas Bershka', details: [] },
    { fichier: 'parfum-cherry-crush.webp', legende: 'Cherry Crush, PS… (Primark)', details: [] },
    { fichier: 'petit-dej.webp', legende: 'Petit-déj', details: [] },
    { fichier: 'skincare.webp', legende: 'Skincare', details: ['Anua Heartleaf 70 Daily Lotion', 'Medicube Zero Pore Serum', 'Missha Vita C Plus'] },
    { fichier: 'garnier.webp', legende: 'Garnier', details: ['Ultra Doux avocat et karité', 'Fructis Grow Strong'] },
    { fichier: 'manteau-marron.webp', legende: 'Manteau marron · Shein', details: [] },
    { fichier: 'pull-raye.webp', legende: 'Pull rayé · Shein', details: [] },
    { fichier: 'doudoune-noire.webp', legende: 'Doudoune noire · Shein', details: [] },
    { fichier: 'haut-bordeaux.webp', legende: 'Haut bordeaux · Shein', details: [] },
    { fichier: 'serum-aromazone.webp', legende: 'Sérum cheveux · Aroma-Zone', details: [] },
  ],
}

export const contact = {
  titre: 'Contactez-moi',
  villes: 'Paris · Grenoble',
  email: 'houssounynadjidatie@gmail.com',
  bouton: 'Envoyez-moi un e-mail',
  instagram: 'https://www.instagram.com/nyx.l23/',
  boutonInstagram: 'Instagram',
  photo: 'portrait-contact.webp',
  description: 'Nadjidatie en pull crème devant un miroir',
}
