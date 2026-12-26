// blocs-robot.js — Blocs du robot Bipo (planète Programmation des 3e) : un seul bloc de départ, des ordres, des capteurs, de la
// peinture. Chaque bloc correspond à UNE ligne de Python (avancer(3), while not est_arrive():…) : c'est la passerelle vers le
// texte. Pas de « si… sinon » : la structure alternative se voit en 4e. Utilisé par blocs.js.
export const COULEURS_ROBOT = { robot: "#2563EB", capteurs: "#B45309", peinture: "#BE185D", repeter: "#15803D", logique: "#0F766E", variables: "#DC143C", maths: "#7E22CE", texte: "#92700C" };
const ENCRES = ["rouge", "vert", "bleu", "jaune", "orange", "violet", "blanc", "noir"].map((c) => [c, c]);
const NOTES = [["do", "do"], ["ré", "ré"], ["mi", "mi"], ["fa", "fa"], ["sol", "sol"], ["la", "la"], ["si", "si"], ["do aigu", "do2"]];

export function definirBlocsRobot(B) {
  if (B.Blocks.rb_depart) return;
  const c = COULEURS_ROBOT, ordre = { previousStatement: null, nextStatement: null, inputsInline: true };
  const nombre = (name) => ({ type: "input_value", name, check: "Number" });
  B.common.defineBlocksWithJsonArray([
    { type: "rb_depart", message0: "▶ au départ %1 %2", args0: [{ type: "input_dummy" }, { type: "input_statement", name: "CORPS" }], colour: c.robot, tooltip: "Le programme commence ici. Les blocs s'exécutent de haut en bas, un par un.", hat: "cap" },
    { type: "rb_avancer", message0: "avancer", ...ordre, colour: c.robot, tooltip: "Bipo avance d'une case dans la direction où il regarde." },
    { type: "rb_avancer_n", message0: "avancer de %1 cases", args0: [nombre("N")], ...ordre, colour: c.robot },
    { type: "rb_reculer_n", message0: "reculer de %1 cases", args0: [nombre("N")], ...ordre, colour: c.robot },
    { type: "rb_tourner", message0: "tourner à %1", args0: [{ type: "field_dropdown", name: "SENS", options: [["droite ↻", "droite"], ["gauche ↺", "gauche"]] }], ...ordre, colour: c.robot, tooltip: "Bipo tourne d'un quart de tour sur place : il ne change pas de case." },
    { type: "rb_ramasser", message0: "ramasser le cristal", ...ordre, colour: c.robot },
    { type: "rb_dire", message0: "dire %1", args0: [{ type: "input_value", name: "T" }], ...ordre, colour: c.robot },
    { type: "rb_attendre", message0: "attendre %1 secondes", args0: [nombre("S")], ...ordre, colour: c.robot },
    { type: "rb_jouer", message0: "jouer la note %1", args0: [{ type: "field_dropdown", name: "NOTE", options: NOTES }], ...ordre, colour: c.robot },
    { type: "rb_peindre", message0: "peindre la case en %1", args0: [{ type: "field_dropdown", name: "COULEUR", options: ENCRES }], ...ordre, colour: c.peinture },
    { type: "rb_mur", message0: "mur devant ?", output: "Boolean", colour: c.capteurs, tooltip: "Vrai s'il y a un mur juste devant Bipo." },
    { type: "rb_cristal", message0: "cristal ici ?", output: "Boolean", colour: c.capteurs, tooltip: "Vrai s'il y a un cristal sur la case de Bipo." },
    { type: "rb_arrive", message0: "arrivé ?", output: "Boolean", colour: c.capteurs, tooltip: "Vrai si Bipo est sur la case d'arrivée." },
    { type: "rb_couleur", message0: "la case est de couleur %1 ?", args0: [{ type: "field_dropdown", name: "COULEUR", options: ENCRES }], output: "Boolean", colour: c.capteurs },
    { type: "rb_distance", message0: "cases libres devant", output: "Number", colour: c.capteurs, tooltip: "Le nombre de cases libres avant le prochain mur." },
    { type: "rb_sac", message0: "cristaux dans le sac", output: "Number", colour: c.capteurs },
    { type: "rb_repeter", message0: "répéter %1 fois %2 %3", args0: [nombre("N"), { type: "input_dummy" }, { type: "input_statement", name: "CORPS" }], previousStatement: null, nextStatement: null, colour: c.repeter },
    { type: "rb_tant_que", message0: "tant que %1 %2 %3", args0: [{ type: "input_value", name: "COND", check: "Boolean" }, { type: "input_dummy" }, { type: "input_statement", name: "CORPS" }], previousStatement: null, nextStatement: null, colour: c.repeter, tooltip: "Recommence tant que la condition est vraie." },
    { type: "rb_afficher", message0: "afficher %1", args0: [{ type: "input_value", name: "T" }], ...ordre, colour: c.texte, tooltip: "Écrit une ligne dans la console." },
  ]);
  const init = B.Blocks.rb_depart.init;
  B.Blocks.rb_depart.init = function () { init.call(this); this.hat = "cap"; };
}

const ombre = (type, champs) => ({ shadow: { type, fields: champs } });
const nb = (n) => ombre("math_number", { NUM: n });
const bloc = (type, inputs, plus = {}) => ({ kind: "block", type, ...(inputs ? { inputs } : {}), ...plus });
export const CATEGORIES_ROBOT = {
  r_robot: { name: "Bipo", colour: COULEURS_ROBOT.robot, contents: [bloc("rb_avancer"), bloc("rb_avancer_n", { N: nb(2) }), bloc("rb_reculer_n", { N: nb(1) }), bloc("rb_tourner"), bloc("rb_tourner", null, { fields: { SENS: "gauche" } }), bloc("rb_ramasser"), bloc("rb_dire", { T: ombre("text", { TEXT: "Bonjour !" }) }), bloc("rb_attendre", { S: nb(1) }), bloc("rb_jouer")] },
  r_capteurs: { name: "Capteurs", colour: COULEURS_ROBOT.capteurs, contents: ["rb_mur", "rb_cristal", "rb_arrive", "rb_couleur", "rb_distance", "rb_sac"].map((t) => bloc(t)) },
  r_peinture: { name: "Peinture", colour: COULEURS_ROBOT.peinture, contents: [bloc("rb_peindre")] },
  r_repeter: { name: "Répéter", colour: COULEURS_ROBOT.repeter, contents: [bloc("rb_repeter", { N: nb(4) }), bloc("rb_tant_que")] },
  r_logique: { name: "Logique", colour: COULEURS_ROBOT.logique, contents: [bloc("logic_compare", { A: nb(0), B: nb(0) }), bloc("logic_operation"), bloc("logic_negate"), bloc("logic_boolean")] },
  r_variables: { name: "Variables", colour: COULEURS_ROBOT.variables, custom: "VARIABLE" },
  r_maths: { name: "Maths", colour: COULEURS_ROBOT.maths, contents: [bloc("math_number"), bloc("math_arithmetic", { A: nb(0), B: nb(0) })] },
  r_texte: { name: "Texte", colour: COULEURS_ROBOT.texte, contents: [bloc("text"), bloc("mb_joindre", { A: ombre("text", { TEXT: "Cristaux : " }), B: nb(0) }), bloc("rb_afficher", { T: ombre("text", { TEXT: "Bonjour" }) })] },
};
export const CATEGORIES_ROBOT_DEFAUT = ["r_robot", "r_capteurs", "r_repeter", "r_logique", "r_variables", "r_maths", "r_texte"];

const COMPTEURS = ["tour", "tour2", "tour3", "tour4"];
/** Expression Python d'un bloc « valeur » du robot, ou null. */
export function expressionRobot(b) {
  switch (b.type) {
    case "rb_mur": return "mur_devant()";
    case "rb_cristal": return "cristal_ici()";
    case "rb_arrive": return "est_arrive()";
    case "rb_couleur": return 'couleur_ici() == "' + b.getFieldValue("COULEUR") + '"';
    case "rb_distance": return "distance_mur()";
    case "rb_sac": return "nb_cristaux()";
  }
  return null;
}
/** Lignes Python d'un bloc « ordre » du robot, ou null. outils = { valeur, corps, ind }. */
export function instructionRobot(b, { valeur, corps, ind }) {
  const v = (nom, defaut) => valeur(b, nom, defaut)[0], I = ind + "    ";
  switch (b.type) {
    case "rb_avancer": return [ind + "avancer()"];
    case "rb_avancer_n": return [ind + "avancer(" + v("N", "1") + ")"];
    case "rb_reculer_n": return [ind + "reculer(" + v("N", "1") + ")"];
    case "rb_tourner": return [ind + "tourner_" + b.getFieldValue("SENS") + "()"];
    case "rb_ramasser": return [ind + "ramasser()"];
    case "rb_dire": return [ind + "dire(" + v("T", '""') + ")"];
    case "rb_attendre": return [ind + "attendre(" + v("S", "1") + ")"];
    case "rb_jouer": return [ind + 'jouer("' + b.getFieldValue("NOTE") + '")'];
    case "rb_peindre": return [ind + 'peindre("' + b.getFieldValue("COULEUR") + '")'];
    case "rb_afficher": return [ind + "print(" + v("T", '""') + ")"];
    case "rb_repeter": {
      let niveau = 0;
      for (let p = b.getSurroundParent(); p; p = p.getSurroundParent()) if (p.type === "rb_repeter") niveau++;
      return [ind + "for " + (COMPTEURS[niveau] || "tour" + (niveau + 1)) + " in range(" + v("N", "0") + "):", ...corps(b, "CORPS", I)];
    }
    case "rb_tant_que": return [ind + "while " + v("COND", "False") + ":", ...corps(b, "CORPS", I)];
  }
  return null;
}
