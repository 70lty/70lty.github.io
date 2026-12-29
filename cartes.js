/* Transforme un projet (voir projets.js) en carte. Utilisé par le site et recopié dans l'éditeur. */
const ETATS = { publie: ["Publié", "ok"], encours: ["En cours", ""], bientot: ["Bientôt", ""], pause: ["En pause", "old"], termine: ["Terminé", "ok"] };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const riche = s => esc(s).replace(/\*([^*\n]+)\*/g, "<b>$1</b>").replace(/\n+/g, "<br>"); // *mot* devient gras
const lienOk = u => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } };
const texteLien = p => p.lienTexte || (/^https?:\/\/(www\.)?github\.com\//i.test(p.lien) ? "Voir sur GitHub" : "Ouvrir le projet");
const VISUELS = {
  pipeline: `<div class="viz"><div class="hud"><span>Pipeline</span></div><div class="pipe" aria-label="Pipeline : photo, détection IA, portions, base nutritionnelle, score"><div><span class="node">◉</span>Photo</div><div><span class="node ai">AI</span>Aliments</div><div><span class="node">g</span>Portions</div><div><span class="node">DB</span>Macros</div><div><span class="node">%</span>Score</div></div><p class="pipe-note">Le modèle <b>repère</b>, le code <b>calcule</b> : aucun chiffre inventé par l'IA.</p></div>`,
  agents: `<div class="viz agents" data-agents aria-label="Graphe : un directeur pilote dix agents spécialisés"><div class="hud"><span>Équipe</span><span>1 directeur · 10 agents</span></div><svg aria-hidden="true"></svg></div>`,
};
function visuel(p) {
  const m = p.media, plein = p.cadrage === "entier" ? " entier" : "";
  if (m?.src) return `<div class="shot${plein}">${m.type === "video"
    ? `<video src="${esc(m.src)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""} muted loop playsinline preload="${m.poster ? "none" : "metadata"}" aria-label="Vidéo du projet ${esc(p.nom)}"></video>`
    : `<img src="${esc(m.src)}" alt="Aperçu du projet ${esc(p.nom)}" loading="lazy">`}</div>`;
  if (VISUELS[p.visuel]) return VISUELS[p.visuel];
  return `<div class="cover shot"><span class="t">${esc(p.nom)}</span></div>`; // pas d'image : le nom en grand
}
function carte(p, i) {
  const [etat, cl] = ETATS[p.etat] ?? ETATS.encours, liste = a => (a ?? []).filter(Boolean);
  const num = (p.section === "outils" ? "OUTIL-" : "PROJET-") + String(i + 1).padStart(2, "0");
  return `<article class="card frame rv" data-tags="${esc(liste(p.technos).join("|"))}"><div class="in">${visuel(p)}<div class="card-body">
    <div class="card-top"><span class="mono">${num}${p.theme ? " / " + esc(p.theme) : ""}</span><span class="stamp ${cl}">${etat}</span></div>
    <h3>${esc(p.nom)}</h3><p>${riche(p.description)}</p>
    ${liste(p.points).length ? `<ul class="adds">${liste(p.points).map(x => `<li>${riche(x)}</li>`).join("")}</ul>` : ""}
    ${liste(p.technos).length ? `<div class="tags">${liste(p.technos).map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div>` : ""}
    ${lienOk(p.lien) ? `<a class="play" href="${esc(p.lien)}" target="_blank" rel="noopener">${esc(texteLien(p))} ↗</a>` : ""}
  </div></div></article>`;
}
