  // Activer le bouton calculer
document.getElementById("btnCalculer").addEventListener("click", function () {
  
  // Récupération des valeurs saisies
  const val1 = document.getElementById("nombre1").value;
  const val2 = document.getElementById("nombre2").value;

  // Zone d'affichage des erreurs
  const messageErreur = document.getElementById("messageErreur");
  messageErreur.textContent = "";

  // Vérification : champs vides
  if (val1 === "" || val2 === "") {
    messageErreur.textContent = "Veuillez remplir les deux champs.";
    return;
  }

  // Conversion en nombres
  const nombre1 = Number(val1);
  const nombre2 = Number(val2);

  // Vérification : saisie non numérique
  if (isNaN(nombre1) || isNaN(nombre2)) {
    messageErreur.textContent = "Veuillez entrer uniquement des nombres.";
    return;
  }

  // Vérification : division par zéro
  if (nombre2 === 0) {
    messageErreur.textContent = "La division par zéro est impossible.";
    return;
  }

  // Calculs des quatre opérations
  const somme = nombre1 + nombre2;
  const difference = nombre1 - nombre2;
  const produit = nombre1 * nombre2;
  const quotient = nombre1 / nombre2;

  // Affichage des résultats
  document.getElementById("resultats").style.display = "block";
  document.getElementById("somme").textContent = somme;
  document.getElementById("difference").textContent = difference;
  document.getElementById("produit").textContent = produit;
  document.getElementById("quotient").textContent = quotient;
});

    // Mise à jour 
document.getElementById("nombre1").addEventListener("input", function () {
  document.getElementById("resultats").style.display = "none";
});

document.getElementById("nombre2").addEventListener("input", function () {
  document.getElementById("resultats").style.display = "none";
});
