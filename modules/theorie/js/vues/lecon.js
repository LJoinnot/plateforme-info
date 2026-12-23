// vues/lecon.js (Le matériel, Logiciels et systèmes) — Théorie en sections + démonstration animée (schéma qui s'allume,
// explorateur de fichiers ou gestionnaire des tâches qui jouent une suite d'actions).
import { el, chargerJson, chargerCss, copier } from "../../../../noyau/js/outils.js";
import { progression } from "../../../../noyau/js/progression.js";
import { Demo } from "../demo.js";
import { reglageVitesse } from "../../../../noyau/js/vitesse-demo.js";

export async function vueLecon(id, ctx, mod) {
  const info = ctx && ctx.etape ? await ctx.etape(id) : null;
  if (ctx && ctx.etape && !info) throw new Error("Leçon introuvable.");
  await chargerCss("modules/theorie/css/theorie.css");
  if (mod.css) await chargerCss(mod.css);
  const lecon = await chargerJson(`${mod.contenu}${id}.json`);
  const noeud = el("div", { className: "lecon lecon-theorie", id: "vueLecon", dataset: { module: mod.id } });
  noeud.append(el("a", { className: "retour", href: mod.route }, "← Parcours"));
  const n = lecon.sections.length;
  noeud.append(el("header", { className: "lecon-entete" },
    el("span", { className: "lecon-surtitre" }, "Leçon"),
    el("h1", {}, lecon.titre),
    el("p", { className: "lecon-resume" }, `${n} notion${n > 1 ? "s" : ""} à lire` + (lecon.demo ? ", puis une démonstration animée." : "."))));
  const blocs = [];
  const sommaire = el("nav", { className: "lecon-sommaire", "aria-label": "Dans cette leçon" }, el("p", { className: "lecon-sommaire-titre" }, "Dans cette leçon"));
  const liste = el("ol", {});
  const aller = (cible) => cible.scrollIntoView({ behavior: "smooth", block: "start" });
  lecon.sections.forEach((s, i) => liste.append(el("li", {}, el("button", { type: "button", onclick: () => aller(blocs[i]) }, el("span", { className: "lecon-num" }, String(i + 1)), el("span", {}, s.titre)))));
  let demoNoeud = null;
  if (lecon.demo) liste.append(el("li", {}, el("button", { type: "button", onclick: () => aller(demoNoeud) }, el("span", { className: "lecon-num" }, "▶"), el("span", {}, "Démonstration"))));
  sommaire.append(liste);
  const theorie = el("div", { className: "theorie" });
  lecon.sections.forEach((s, i) => {
    const corps = el("div", { className: "lecon-texte", html: s.html });
    corps.querySelectorAll("table").forEach((t) => { const d = el("div", { className: "tableau-defile defilement-horizontal" }); t.replaceWith(d); d.append(t); });
    // Scripts prêts à l'emploi (planète Unity) : nom du fichier, copier, télécharger
    corps.querySelectorAll(".code-kit[data-fichier]").forEach((k) => {
      const nom = k.dataset.fichier, etat = el("span", { className: "sr-only", role: "status" });
      const bouton = el("button", { type: "button", className: "bouton secondaire" }, "📋 Copier");
      bouton.addEventListener("click", async () => {
        try { await copier(k.querySelector("code").textContent); bouton.textContent = "✔ Copié"; } catch (e) { bouton.textContent = "Copie impossible"; }
        etat.textContent = bouton.textContent; setTimeout(() => { bouton.textContent = "📋 Copier"; }, 2000);
      });
      k.prepend(el("div", { className: "code-kit-barre" }, el("strong", {}, "📜 " + nom), bouton, el("a", { className: "bouton secondaire", href: mod.contenu + "kit/" + nom, download: nom }, "⬇ Télécharger"), etat));
    });
    corps.querySelectorAll(".lien-kit").forEach((k) => k.after(el("p", {}, el("a", { className: "bouton principal", href: mod.contenu + "kit/kit-de-survie.zip", download: "kit-de-survie.zip" }, "⬇ Télécharger tout le kit (.zip)"))));
    const bloc = el("section", { className: "carte section-lecon" }, el("h2", {}, el("span", { className: "lecon-num" }, String(i + 1)), el("span", {}, s.titre)), corps);
    blocs.push(bloc); theorie.append(bloc);
  });
  noeud.append(el("div", { className: "lecon-corps" }, sommaire, theorie));

  // --- Démonstration -----------------------------------------------------------
  const signal = { annule: false };
  let demo = null, enCours = false;
  if (lecon.demo) {
    const hote = el("div", { className: "demo-hote", id: "demoHote" });
    const bouton = el("button", { className: "bouton principal", type: "button", id: "boutonDemo" }, "▶ Lancer la démonstration");
    bouton.addEventListener("click", async () => {
      if (enCours) return;
      enCours = true; signal.annule = false; bouton.disabled = true;
      try { await demo.jouer(signal); } finally { bouton.disabled = false; bouton.textContent = "↻ Rejouer la démonstration"; enCours = false; }
    });
    demoNoeud = el("section", { className: "carte demo", id: "demo" }, el("h2", {}, "🎬 " + lecon.demo.titre), el("div", { className: "actions" }, bouton, reglageVitesse()), hote);
    noeud.append(demoNoeud);
    demo = new Demo(hote, lecon.demo, { base: mod.contenu });
  }
  noeud.append(el("div", { className: "actions fin-lecon" }, el("a", { className: "bouton secondaire", href: mod.route }, "Retour au parcours")));
  if (info) progression.marquer(id, "lecon", "vue").catch(() => {});
  return {
    noeud,
    apresAffichage: () => (demo ? demo.preparer() : null),
    quitter() { signal.annule = true; if (demo) demo.detruire(); },
  };
}
