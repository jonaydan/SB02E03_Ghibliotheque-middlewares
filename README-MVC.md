# Architecture MVC

## Les dossiers

On va organiser nos dossiers comme ceci :

```
B02-Ghibliotheque/
├── controllers/
├── routes/
├── models/
├── views/
├── public/
├── .gitignore
├── index.mjs
└── package.json
```

## Variables d'environnement

Données/informations de configuration qui vont rester sur la machine locale, qui ne vont être partagées nulle part.

par ex :

- Un token API
- Des identifiants de connexion à la base de données
- Un numéro de port pour le serveur Web

On place tout ça dans un fichier nommé `.env`, lui-même ajouté au `.gitignore` !

Pour charger les variables dans notre appli JS, on installe le package `dotenv` (`npm i dotenv`).

