# Galerie 3 Colonnes avec CSS Grid

Une galerie de photos moderne et responsive construite avec CSS Grid, comportant une image mise en avant et plusieurs fonctionnalités interactives.

## Aperçu

Ce projet est une galerie visuelle élégante mettant en valeur des photos de Brazzaville et du Congo. Elle est entièrement responsive et inclut plusieurs fonctionnalités avancées.

## Fonctionnalités

- **CSS Grid** avancé avec une image mise en avant (span 2 colonnes et 2 lignes)
- **3 breakpoints** responsives :
  - Desktop : 3 colonnes
  - Tablette : 2 colonnes
  - Mobile : 1 colonne
- **Overlay** fluide au survol (titre + description)
- **Lightbox** au clic pour agrandir les images
- **Filtre par catégorie** (Tous, Ville, Nature, Culture)
- **Lazy loading** des images pour de meilleures performances
- Design moderne avec animations smooth

## Technologies utilisées

- HTML5
- CSS3 (CSS Grid + Flexbox)
- JavaScript Vanilla

## Structure du projet
```

akieni-semaine-4-projet-2/ 
├── index.html
├── style.css
├── app.js
├── README.md
└── images/
```


## Installation

1. Clone le dépôt :
   
```
   git clone https://github.com/ton-username/galerie-grid.git
```

2. Ouvre le fichier dans ton navigateur.

Aucune installation de dépendances n’est requise.

## Utilisation

- Clique sur les boutons de filtre pour trier les images par catégorie.
- Clique sur n’importe quelle image pour l’ouvrir en grand dans la lightbox.
- La galerie est entièrement responsive et s’adapte à tous les écrans.

## Personnalisation

### Ajouter des images

Ajoute de nouvelles images dans la div .gallery en respectant la structure :

```
<div class="gallery-item" data-category="ville">
    <img src="..." alt="..." loading="lazy">
    <div class="overlay">
        <h3>Titre</h3>
        <p>Description</p>
    </div>
</div>
```

### Changer les couleurs

Modifie les variables CSS dans :

```
:root {
    --primary: #1e3a8a;
    --text: #1f2937;
}
```

## Améliorations futures possibles

- Pagination avancée
- Recherche par mots-clés
- Mode sombre automatique
- Intégration avec une API (Unsplash, etc.)
- Version avec Masonry Grid

## Licence

Ce projet est open source et libre d’utilisation (MIT License).

---

**Conseil** :  
Remplace `ton-username` et le nom du dépôt par les tiens avant de le publier.