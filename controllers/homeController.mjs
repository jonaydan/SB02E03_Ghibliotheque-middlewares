// import des données
import movies from "../models/movies.mjs";

export const homePage = (req, res) => {
  // les 3 premiers films
  const movieList = movies.slice(0, 3);
  res.render("home", { movieList, appName: process.env.APP_NAME }); // "home" => "./views/home.ejs"
};

