<<<<<<< HEAD
/* ============================================================
   1. THÈME CLAIR / SOMBRE
   ============================================================ */

// On récupère le bouton de thème
const themeButton = document.getElementById("themeButton");

// On regarde si un thème a été sauvegardé dans le navigateur
const themeSauvegarde = localStorage.getItem("theme");

// Si le thème clair était sauvegardé, on l'applique dès le chargement
if (themeSauvegarde === "clair") {
  document.body.classList.add("theme-clair");
  themeButton.textContent = "☀️";
}

// Quand on clique sur le bouton de thème
themeButton.addEventListener("click", function () {
  // On ajoute ou retire la classe "theme-clair" sur le body
  document.body.classList.toggle("theme-clair");

  // On vérifie si le thème clair est maintenant actif
  if (document.body.classList.contains("theme-clair")) {
    // Mode clair → soleil + sauvegarde
    themeButton.textContent = "☀️";
    localStorage.setItem("theme", "clair");
  } else {
    // Mode sombre → lune + sauvegarde
    themeButton.textContent = "🌙";
    localStorage.setItem("theme", "sombre");
  }
});

/* ============================================================
   2. BOUTON RETOUR EN HAUT
   ============================================================ */

const retourHaut = document.getElementById("retourHaut");

// À chaque scroll dans la page
window.addEventListener("scroll", function () {
  // Si on a scrollé de plus de 300 pixels → on montre le bouton
  if (window.scrollY > 300) {
    retourHaut.classList.add("visible");
  } else {
    retourHaut.classList.remove("visible");
  }
});

// Au clic sur le bouton → on remonte en douceur
retourHaut.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* ============================================================
   3. ANNÉE AUTOMATIQUE DANS LE FOOTER
   ============================================================ */

const anneeElement = document.getElementById("annee");

// new Date() = maintenant, getFullYear() = l'année (ex: 2026)
anneeElement.textContent = new Date().getFullYear();

/* ============================================================
   4. BARRE DE NAVIGATION MOBILE (lien actif)
   ============================================================ */

// On récupère tous les liens de la barre du bas
const liensBarreBas = document.querySelectorAll(".barre-bas a");

// On récupère toutes les sections de la page
const sections = document.querySelectorAll("section");

// À chaque scroll, on met à jour le lien actif dans la barre du bas
window.addEventListener("scroll", function () {
  // Position actuelle du scroll (en pixels depuis le haut)
  let positionActuelle = window.scrollY;

  // On parcourt chaque section
  sections.forEach(function (section) {
    // Le haut de la section (moins 100px pour compenser le header)
    let hautSection = section.offsetTop - 100;

    // Le bas de la section
    let basSection = hautSection + section.offsetHeight;

    // Si on est dans cette section
    if (positionActuelle >= hautSection && positionActuelle < basSection) {
      // On récupère l'id de la section (ex: "accueil")
      let idSection = section.getAttribute("id");

      // On parcourt tous les liens de la barre du bas
      liensBarreBas.forEach(function (lien) {
        // On retire la classe "actif" de tous les liens
        lien.classList.remove("actif");

        // Si le lien pointe vers la section actuelle, on l'active
        if (lien.getAttribute("href") === "#" + idSection) {
          lien.classList.add("actif");
        }
      });
    }
  });
});
=======
/* ============================================================
   1. THÈME CLAIR / SOMBRE
   ============================================================ */

// On récupère le bouton de thème
const themeButton = document.getElementById("themeButton");

// On regarde si un thème a été sauvegardé dans le navigateur
const themeSauvegarde = localStorage.getItem("theme");

// Si le thème clair était sauvegardé, on l'applique dès le chargement
if (themeSauvegarde === "clair") {
  document.body.classList.add("theme-clair");
  themeButton.textContent = "☀️";
}

// Quand on clique sur le bouton de thème
themeButton.addEventListener("click", function () {
  // On ajoute ou retire la classe "theme-clair" sur le body
  document.body.classList.toggle("theme-clair");

  // On vérifie si le thème clair est maintenant actif
  if (document.body.classList.contains("theme-clair")) {
    // Mode clair → soleil + sauvegarde
    themeButton.textContent = "☀️";
    localStorage.setItem("theme", "clair");
  } else {
    // Mode sombre → lune + sauvegarde
    themeButton.textContent = "🌙";
    localStorage.setItem("theme", "sombre");
  }
});

/* ============================================================
   2. BOUTON RETOUR EN HAUT
   ============================================================ */

const retourHaut = document.getElementById("retourHaut");

// À chaque scroll dans la page
window.addEventListener("scroll", function () {
  // Si on a scrollé de plus de 300 pixels → on montre le bouton
  if (window.scrollY > 300) {
    retourHaut.classList.add("visible");
  } else {
    retourHaut.classList.remove("visible");
  }
});

// Au clic sur le bouton → on remonte en douceur
retourHaut.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* ============================================================
   3. ANNÉE AUTOMATIQUE DANS LE FOOTER
   ============================================================ */

const anneeElement = document.getElementById("annee");

// new Date() = maintenant, getFullYear() = l'année (ex: 2026)
anneeElement.textContent = new Date().getFullYear();

/* ============================================================
   4. BARRE DE NAVIGATION MOBILE (lien actif)
   ============================================================ */

// On récupère tous les liens de la barre du bas
const liensBarreBas = document.querySelectorAll(".barre-bas a");

// On récupère toutes les sections de la page
const sections = document.querySelectorAll("section");

// À chaque scroll, on met à jour le lien actif dans la barre du bas
window.addEventListener("scroll", function () {
  // Position actuelle du scroll (en pixels depuis le haut)
  let positionActuelle = window.scrollY;

  // On parcourt chaque section
  sections.forEach(function (section) {
    // Le haut de la section (moins 100px pour compenser le header)
    let hautSection = section.offsetTop - 100;

    // Le bas de la section
    let basSection = hautSection + section.offsetHeight;

    // Si on est dans cette section
    if (positionActuelle >= hautSection && positionActuelle < basSection) {
      // On récupère l'id de la section (ex: "accueil")
      let idSection = section.getAttribute("id");

      // On parcourt tous les liens de la barre du bas
      liensBarreBas.forEach(function (lien) {
        // On retire la classe "actif" de tous les liens
        lien.classList.remove("actif");

        // Si le lien pointe vers la section actuelle, on l'active
        if (lien.getAttribute("href") === "#" + idSection) {
          lien.classList.add("actif");
        }
      });
    }
  });
});
>>>>>>> 0d246d37dfeeb7897b8d698462d5850ec2dce3ce
