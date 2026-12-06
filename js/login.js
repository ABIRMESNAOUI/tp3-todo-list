// TP3 · Partie A : la page de connexion

// ----- Étape 1 : sélection des éléments et constantes -----
const formulaire = document.getElementById("formulaire");
const champUsername = document.getElementById("username");
const champPassword = document.getElementById("password");
const erreurPassword = document.getElementById("erreur-password");
const bouton = document.getElementById("bouton");
const message = document.getElementById("message");

const MOT_DE_PASSE = "javascript2026";

// Renvoie true si le mot de passe contient au moins 8 caractères
const longueurValide = password => password.length >= 8;

// ----- Étape 2 : validation du mot de passe en direct -----
champPassword.addEventListener("input", () => {
  if (longueurValide(champPassword.value)) {
    erreurPassword.textContent = "";
  } else {
    erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
  }
});

// ----- Étape 3 : vérification de la saisie avec throw -----
function verifierSaisie(username, password) {
  if (username === "" || password === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}

// ----- Étape 4 : faux serveur avec une Promise -----
function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) {
        resolve("Connexion réussie");
      } else {
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    }, 1500);
  });
}

// ----- Étape 5 : envoi du formulaire avec async / await -----
formulaire.addEventListener("submit", async e => {
  e.preventDefault(); // empêche le rechargement de la page
  message.textContent = "";

  const username = champUsername.value.trim();
  const password = champPassword.value;

  try {
    verifierSaisie(username, password);
    bouton.disabled = true;
    bouton.textContent = "Connexion…";

    await verifierConnexion(username, password);

    // Succès : redirection vers la page des tâches
    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});
