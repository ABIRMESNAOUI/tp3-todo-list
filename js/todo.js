// TP3 · Partie B : la liste de tâches

// ----- Éléments de la page -----
const bienvenue = document.getElementById("bienvenue");
const formTache = document.getElementById("form-tache");
const champTache = document.getElementById("nouvelle-tache");
const message = document.getElementById("message");
const chargement = document.getElementById("chargement");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

// ----- Étape 6 : accueillir l'utilisateur -----
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
  // Pas de nom dans l'URL : retour à la connexion
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}

// ----- Variables d'état -----
let taches = [];
let filtreActuel = "toutes";
let minuteurMessage; // pour annuler l'effacement du message si besoin

// ----- Étape 7 : charger les tâches avec fetch -----
async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error("Erreur HTTP " + reponse.status);
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    message.textContent = "Impossible de charger les tâches.";
    message.classList.add("erreur");
  } finally {
    chargement.hidden = true;
  }
}

// ----- Étape 8 : afficher les tâches (+ étapes 11 et 12) -----
function afficherTaches() {
  liste.innerHTML = "";

  // Étape 12 : ne garder que les tâches du filtre choisi
  const tachesAffichees = taches.filter(tache => {
    if (filtreActuel === "afaire") return !tache.terminee;
    if (filtreActuel === "terminees") return tache.terminee;
    return true; // "toutes"
  });

  tachesAffichees.forEach(tache => {
    const li = document.createElement("li");

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    // l'index dans le tableau d'origine (utile pour l'étape 10)
    caseACocher.dataset.index = taches.indexOf(tache);

    const span = document.createElement("span");
    span.textContent = tache.texte;

    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.append(caseACocher, span);
    liste.appendChild(li);
  });

  // Étape 11 : compteur avec reduce
  const nbTerminees = taches.reduce((total, t) => total + (t.terminee ? 1 : 0), 0);
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// ----- Affichage d'un message temporaire -----
function afficherMessage(texte, estErreur, duree) {
  clearTimeout(minuteurMessage);
  message.textContent = texte;
  message.classList.toggle("erreur", estErreur);
  if (duree) {
    minuteurMessage = setTimeout(() => {
      message.textContent = "";
      message.classList.remove("erreur");
    }, duree);
  }
}

// ----- Étape 9 : ajouter une tâche -----
formTache.addEventListener("submit", e => {
  e.preventDefault();
  const texte = champTache.value.trim();

  if (texte === "") return; // champ vide : on ne fait rien

  const existe = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());
  if (existe) {
    afficherMessage("Cette tâche existe déjà.", true);
    return;
  }

  taches.push({ texte: texte, terminee: false });
  champTache.value = "";
  afficherTaches();
  afficherMessage("Tâche ajoutée ✔", false, 2000);
});

// ----- Étape 10 : cocher une tâche (délégation d'événement) -----
liste.addEventListener("change", e => {
  if (e.target.type === "checkbox") {
    const index = Number(e.target.dataset.index);
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

// ----- Étape 12 : filtrer les tâches -----
boutonsFiltre.forEach(bouton => {
  bouton.addEventListener("click", () => {
    filtreActuel = bouton.dataset.filtre;
    boutonsFiltre.forEach(b => b.classList.remove("actif"));
    bouton.classList.add("actif");
    afficherTaches();
  });
});

// ----- Lancement -----
if (username) {
  chargerTaches();
}
