# Site Web - Académie Jean Vilar

Site web pour consulter tous les établissements de l'Académie Jean Vilar avec leurs informations de contact.

## 📋 Fonctionnalités

- ✅ Liste de tous les établissements de l'académie
- ✅ Recherche par nom, email ou ville
- ✅ Affichage des informations pour chaque établissement :
  - 📧 Adresse email (lien cliquable)
  - 📚 Lien Pronote (si disponible)
  - 🌐 Site web (si disponible)
  - 📍 Ville
  - ✅ Indicateur si le site est en ligne ou hors ligne

## 🚀 Utilisation

1. Ouvrez le fichier `index.html` dans votre navigateur web
2. Utilisez la barre de recherche pour filtrer les établissements
3. Cliquez sur les liens pour accéder aux emails, Pronote ou sites web

## 📝 Modifier les établissements

Pour ajouter ou modifier des établissements, éditez le fichier `data.js` :

```javascript
{
    nom: "Nom de l'établissement",
    ville: "Ville",
    email: "email@exemple.fr",
    pronote: "https://lien-pronote.index-education.net/pronote/", // ou null
    site: "https://www.site-web.fr" // ou null
}
```

## 🎨 Personnalisation

- **Couleurs** : Modifiez les variables CSS dans `style.css` (section `:root`)
- **Layout** : Ajustez la grille dans `.etablissements-grid` pour changer le nombre de colonnes

## 📱 Responsive

Le site est entièrement responsive et s'adapte aux écrans mobiles, tablettes et ordinateurs.

