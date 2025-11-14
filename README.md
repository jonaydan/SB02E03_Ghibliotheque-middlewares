# 🛠️ Middlewares pour notre Ghibliothèque 🏯

Après avoir créé notre magnifique site de présentation des films Ghibli, il est temps d'améliorer notre application avec des middlewares Express. Les middlewares sont essentiels dans une application Express - ils permettent de traiter les requêtes, d'ajouter des fonctionnalités et de gérer les erreurs de manière élégante.

## 🧩 Qu'est-ce qu'un middleware ?

Les middlewares sont le cœur d'Express ! Ils servent à tout : gérer des routes, des assets, des erreurs, de la journalisation, et ajouter des fonctionnalités aux objets `req` et `res`. En fait, Express n'est presque qu'un processeur de middlewares.

## 🤔 DRTFMY (Don't Read The Funky Manual Yet)

![wait what?](https://media.giphy.com/media/g0Qm6fYFmsVwMeKKbl/giphy.gif)

Vous êtes d'excellents développeurs, et vous avez certainement déjà le réflexe de consulter la documentation quand vous rencontrez un problème. Mais pour cet atelier, nous vous demandons de faire une petite exception 😊

Pourquoi ? Parce que la documentation d'Express, bien que très complète, utilise justement la journalisation et la gestion des 404 comme exemples principaux pour illustrer les middlewares ! Si vous la consultez tout de suite, vous trouverez directement la solution à notre challenge.

Essayez d'abord par vous-même, puis consultez la documentation si nécessaire.

## 📋 Ce que nous allons faire

Vous allez reprendre votre projet Ghibliothèque et y ajouter deux fonctionnalités essentielles via des middlewares :

### 1️⃣ Gestion des 404 personnalisée pour notre univers Ghibli

En utilisant le concept de middleware, créez une gestion des erreurs 404 qui s'affiche lorsqu'aucune route n'a été trouvée pour le chemin demandé par l'utilisateur.

**Rappel important** : L'ordre des middlewares est crucial !

- N'oubliez pas que la vue `404.ejs` existe déjà dans votre répertoire `views`
  
<details>
<summary>💡 Indice pour la gestion des 404</summary>

Un middleware pour gérer les 404 doit être placé **après** toutes vos routes définies. Pourquoi ? Parce que si Express arrive à ce middleware, cela signifie qu'aucune route précédente n'a géré la requête.

La structure de base d'un middleware ressemble à ceci :
```javascript
app.use((req, res, next) => {
  // Votre code ici
});
```

Pour une page 404, vous n'avez pas besoin d'appeler `next()` car c'est la fin du traitement. À la place, vous devez :
1. Définir le statut de la réponse à 404
2. Rendre votre template 404.ejs avec un message approprié

N'oubliez pas de passer les données nécessaires à votre template, comme vous l'avez fait pour les autres pages.
</details>

### 2️⃣ Journalisation des visites sur notre Ghibliothèque

Créez un middleware qui enregistre des informations dans la console à chaque requête sur notre site Ghibli. Ce middleware doit journaliser :
- La date précise de la requête
- L'adresse IP du visiteur
- Le chemin accédé (quelle page de notre Ghibliothèque a été visitée)

Pour trouver ces informations, vous pouvez explorer l'objet `req` (Request) d'Express. N'hésitez pas à utiliser `console.log(req)` pour examiner sa structure et découvrir où se trouvent ces informations.

<details>
<summary>💡 Indice pour la journalisation</summary>

Un middleware de journalisation doit être placé **avant** vos routes pour capturer toutes les requêtes.

La structure de base sera :
```javascript
app.use((req, res, next) => {
  // Code pour journaliser les informations
  console.log(/* vos informations formatées */);
  
  // Important : n'oubliez pas d'appeler next() pour passer au middleware suivant !
  next();
});
```

Pour trouver les informations nécessaires :
- La date peut être obtenue avec `new Date()`
- L'IP du client se trouve quelque part dans l'objet `req` (indice : cherchez dans les propriétés liées à la connexion)
- Le chemin de la requête est une propriété directe de l'objet `req`

Si vous avez du mal à trouver ces propriétés, essayez d'examiner l'objet `req` avec un `console.log()` limité à certaines propriétés clés plutôt que l'objet entier qui est très volumineux.
</details>

## ⭐ Bonus : Formatage élégant des logs

Formatez vos messages de journalisation pour qu'ils suivent ce format précis :
`[date-iso ip] path`

Par exemple : `[2025-03-06T14:30:45.123Z 192.168.1.1] /movies/2baf70d1-42bb-4437-b551-e5fed5a87abe`

Ce format permettra de facilement filtrer et analyser les logs de votre Ghibliothèque si vous souhaitez un jour implémenter des statistiques de visite.

<details>
<summary>💡 Indice pour le formatage des logs</summary>

Pour obtenir une date au format ISO, vous pouvez utiliser la méthode `toISOString()` sur un objet Date :
```javascript
const dateISO = new Date().toISOString();
```

Pour construire votre message formaté, vous pouvez utiliser la concaténation de chaînes ou les template literals (avec backticks) :
```javascript
const logMessage = `[${dateISO} ${ip}] ${path}`;
```

N'oubliez pas que les espaces et la ponctuation dans votre format sont importants pour la lisibilité !
</details>

## 🔍 Conseils pour réussir

- Rappelez-vous que les middlewares sont exécutés dans l'ordre où ils sont définis
- Pour la journalisation, placez votre middleware au début de la chaîne pour capturer toutes les requêtes
- Pour la gestion des 404, placez votre middleware après toutes vos routes définies
- Utilisez `next()` pour passer au middleware suivant quand c'est nécessaire
- Pensez à l'expérience utilisateur : une belle page 404 thématique Ghibli sera bien plus appréciée qu'un simple message d'erreur

Bonne chance dans l'amélioration de votre Ghibliothèque avec ces middlewares essentiels ! 🌟

