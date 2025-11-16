// import des données
import movies from "../models/movies.mjs";

// 🔧 FONCTION HELPER : Convertir les minutes en format "Xh00"
// Exemple : 125 minutes → "2h05"
function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h${mins.toString().padStart(2, '0')}`;
}

// liste des films
export const moviesList = (req, res) => {
  // tous films
  res.render("movies", { movieList: movies, appName: process.env.APP_NAME }); // "movies" => "./views/movies.ejs"
};

// fichie film
export const movieShow = (req, res) => {
  // on récupère l'id du film à afficher
  const id = Number(req.params.id); // ou parseInt(req.params.id)
  // console.log(typeof id);
  // on va chercher le film correspondant l'id recherché
  const movie = movies.find(m => m.id === id);
  // => ceal retourne un objet ou undefined

  // si film non trouvé (undefined), 404
  if(!movie) {
    res.status(404).render("404");
  } else {
    // si film trouvé, on l'affiche
    // on dynamise la vue
    res.render("movie", { 
      movie, 
      formatDuration,  // 👈 Passe la fonction à la vue
      appName: process.env.APP_NAME 
    });
  }
};

