// import express
import express from "express";
// gestion du .env
import dotenv from "dotenv";
// import pour gérer les chemins de fichiers
import path from 'path';
import { fileURLToPath } from 'url';
import movies from "./models/movies.mjs";
console.log(movies); //Verifie les donnees sont bien importees

// on charge les variables dans process.env
dotenv.config();

// Recréer __dirname pour les modules ES6
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// le serveur écoute sur le port défini dans le .env
// ou par défaut sur le port 3000, si le .env n'est pas présent
const PORT = process.env.PORT || 3000;
// idem pour l'APP_NAME
const APP_NAME = process.env.APP_NAME || "La biblio Ghibli";

// /!\ NOTE : si on ne met pas "type": "module" dans package .json
// nos fichiers js doivent avoir l'extension .mjs

// import des routeurs
import { homeRouter } from "./routes/homeRouter.mjs";
import { moviesRouter } from "./routes/moviesRouter.mjs";

// on crée une application express
const app = express();

// configuration EJS
app.set("view engine", "ejs");
// on indique aussi le dossier de vues
app.set("views", path.join(__dirname, 'views'));

// fichiers statiques (images, CSS, JS (front), etc...).
app.use(express.static(path.join(__dirname, 'public')));

// 1️⃣ Middleware de journalisation
app.use((req, res, next) => {
  //Recupere les informations
  const date = new Date().toISOString();
  const ip = req.ip; //L'IP de l'utilisateur
  const pathname = req.path; //Le chemin visité
  //Affiche dans la console
  console.log(`[${date} ${ip}] ${pathname}`);
  next(); //Passe au middleware suivant
});

// 2️⃣ Middleware de mesure du temps de réponse
app.use((req, res, next) => {
  const start = Date.now();

  // Intercepter la fin de la réponse
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`⏱️ ${req.method} ${req.path} - ${duration}ms`);
  });

  next();
});

// 3️⃣ Middleware de sécurité (headers)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});

// 🔧 FONCTION HELPER : Convertir les minutes en format "Xh00"
// Exemple : 125 minutes → "2h05"
function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h${mins.toString().padStart(2, '0')}`;
}

// utilisation du router "home"
app.use("/", homeRouter);
// routeur "movies"
app.use("/movies", moviesRouter);
app.get('/', (req, res) => {
  const movieList = movies.slice(0,3);
  res.render('home', { moviesList: movieList, appName: "Ghibliothèque"  });
});
app.get('/movies', (req, res) => {
  res.render("movies", { movieList: movies, appName: "Ghibliothèque" });
});
app.get('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movie = movies.find(m => m.id === id);
  if (!movie) {
    res.status(404).render("404");
  } else {
    res.render("movie", {
      movie, 
      formatDuration,  // 👈 Passe la fonction à la vue
      appName: "Ghibliothèque" 
    });
  }
});
// 4️⃣ Middleware de gestion des 404 (TOUJOURS EN DERNIER)
app.use((req, res) => {
  res.status(404).render("404", 
    { appName: "Ghibliothèque" });
});

// démarrer un serveur Web
app.listen(PORT, () => {
  console.log(`Application ${APP_NAME} démarrée sur http://localhost:${PORT}`);
});