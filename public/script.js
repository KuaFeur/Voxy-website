const apercu = document.getElementById("apercu");
const desc = document.getElementById("desc");
const etat = document.getElementById("etat");
const choix = (nom) => document.querySelector(`input[name="${nom}"]:checked`).value;

function maj() {
  const lieu = choix("lieu");
  let texte = `Salut ! Je cherche un hébergement pour ${choix("type")}`;
  texte += lieu ? `, ${lieu}.` : ". Je ne sais pas encore quel emplacement choisir.";
  if (desc.value.trim()) texte += `\n\n${desc.value.trim()}`;
  apercu.textContent = texte;
  etat.textContent = "";
}

document.querySelector(".builder").addEventListener("input", maj);
maj();

document.getElementById("copier").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(apercu.textContent);
    etat.textContent = "Message copié. Ouvre le Discord et colle-le.";
  } catch {
    getSelection().selectAllChildren(apercu);
    etat.textContent = "La copie automatique est bloquée. Le message est sélectionné : fais Ctrl+C.";
  }
});
