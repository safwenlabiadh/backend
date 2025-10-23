const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🧠 Connexion MongoDB locale (ou Atlas)

mongoose.connect("mongodb://localhost:27017/gestion-payment-db")
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch(err => console.log("Erreur MongoDB :", err));



/*fonctionnalitées des utilisateurs*/
// Schéma et modèle pour coordinateur
const CoordinateurShema=new mongoose.Schema({
  cin: Number,
  nom: String,
  prenom: String,
  fonction:String,
  rib: Number,
  banque: String,
  etat: String,
  email: String,
  pwd: String
})


// Schéma et modèle pour formateur
const FormateurSchema = new mongoose.Schema({
  cin: Number,
  nom: String,
  prenom: String,
  rib: Number,
  banque: String,
  etat: String,
  email: String,
  pwd: String
});


//creation des modeles
const Formateur = mongoose.model("Formateur", FormateurSchema);
const Coordinateur = mongoose.model("Coordinateur", CoordinateurShema);


/*ROOTES API*/

/**Formateur**/
// Récupérer tous les formateurs
app.get("/formateur", async (req, res) => {
  const formateurs = await Formateur.find();
  res.json(formateurs);
});

// Ajouter un nouveau formateur
app.post("/formateur", async (req, res) => {
  const formateur = new Formateur(req.body);
  await formateur.save();
  res.json(formateur);
});


/**Coordinateur**/
// Récupérer tous les coordinateurs
app.get("/coordinateur", async (req, res) => {
  const coordinateurs = await Coordinateur.find();
  res.json(coordinateurs);
});


//Ajouter un coordinateur
app.post("/coordinateur", async (req, res) => {
  const coordinateur = new Coordinateur(req.body);
  await coordinateur.save();
  res.json(coordinateur);
});


// Démarrer le serveur
app.listen(5000, () => console.log("Serveur sur http://localhost:5000"));
