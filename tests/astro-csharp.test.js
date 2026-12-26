/* Tests du moteur C# (modules/programmation/js/moteur/astro-csharp.js). Lancer : node tests/astro-csharp.test.js */
"use strict";
const assert = require("assert");
const Cs = require("../modules/programmation/js/moteur/astro-csharp.js");
let n = 0;
function test(nom, f) { try { f(); n++; console.log("  ✓ " + nom); } catch (e) { console.error("  ✗ " + nom + "\n    " + (e.stack || e)); process.exitCode = 1; } }

/** Exécute et rend les lignes affichées (échoue si le programme ne compile pas ou s'arrête). */
function sortie(code, entrees) {
  const m = Cs.executer(code, { scenario: { entrees: entrees || [] } });
  assert.ok(!m.erreur, (m.erreur && m.erreur.texte()) + "\n" + code);
  assert.ok(m.termine, "programme non terminé");
  return m.sortie.replace(/\n$/, "").split("\n");
}
function expr(e, avant) { return sortie((avant || "") + " Console.WriteLine(" + e + ");")[0]; }
function codes(code) { return new Cs.Machine(code).erreurs.map((e) => e.code); }
function avert(code) { return new Cs.Machine(code).avertissements.map((e) => e.code); }

test("affichage, types et calculs", () => {
  assert.deepStrictEqual(sortie('Console.WriteLine("Bonjour"); Console.Write("a"); Console.Write(1); Console.WriteLine();'), ["Bonjour", "a1"]);
  for (const [e, r] of [["7 / 2", "3"], ["-7 / 2", "-3"], ["-7 % 3", "-1"], ["7 / 2.0", "3,5"], ["7.0", "7"], ["0.1 + 0.2", "0,30000000000000004"], ["0.1m + 0.2m", "0,3"], ["1.50m * 2", "3,00"], ["10m / 4", "2,5"], ["1m / 3", "0,3333333333333333333333333333"],
    ["2 + 3 * 4", "14"], ["(2 + 3) * 4", "20"], ["int.MaxValue + 1 - 1 > 0", "True"], ["3 > 2 && !(1 == 2)", "True"], ["'A' + 1", "66"], ["(char)('A' + 1)", "B"], ["(int)3.99", "3"], ["(int)-3.99", "-3"], ["\"a\" + 1 + 2", "a12"], ["1 + 2 + \"a\"", "3a"], ["\"\" + 'x' + true", "xTrue"],
    ["1e20", "1E+20"], ["0.00001", "1E-05"], ["123456789012345.0", "123456789012345"], ["1.0f / 3", "0,33333334"], ["1.0 / 0", "∞"], ["9000000000", "9000000000"], ["5 / 2 * 2.0", "4"], ["1_000", "1000"], ["7 & 3", "3"], ["1 << 4", "16"], ["\"abc\"[1]", "b"], ["\"abc\"[^1]", "c"]]) assert.strictEqual(expr(e), r, e);
  assert.strictEqual(sortie("int a = int.MaxValue; a++; Console.WriteLine(a);")[0], "-2147483648");
  assert.strictEqual(sortie("long f = 1; for (int i = 1; i <= 20; i++) f *= i; Console.WriteLine(f);")[0], "2432902008176640000");
});
test("textes interpolés, formats belges et alignement", () => {
  assert.strictEqual(sortie('double p = 1234.5; Console.WriteLine($"{p:F2}|{p:N2}|{p:C}|{p,10:F1}|{12,-4}|{7:D3}|{0.256:P0}|{{x}}|{p:0.00}|{5.5:0.##}|{p:#,##0.0}");')[0],
    "1234,50|1\u202f234,50|1\u202f234,50\u00a0€|    1234,5|12  |007|26\u00a0%|{x}|1234,50|5,5|1\u202f234,5");
  assert.strictEqual(sortie('int a = 3; Console.WriteLine($"{(a > 2 ? "oui" : "non")} {a * 2} {a}"); ')[0], "oui 6 3");
  assert.strictEqual(sortie('Console.WriteLine("{0} et {1,4}", 1, 2);')[0], "1 et    2");
  assert.strictEqual(sortie('Console.WriteLine(string.Join("-", new int[] { 1, 2, 3 }));')[0], "1-2-3");
  assert.strictEqual(sortie('Console.WriteLine("a\\tb\\\\"); Console.WriteLine(@"c:\\t");').join("|"), "a\tb\\|c:\\t");
  assert.strictEqual(expr("3.14159.ToString(\"F2\")"), "3,14");
});
test("lecture au clavier et conversions", () => {
  assert.deepStrictEqual(sortie('Console.Write("Âge ? "); int a = int.Parse(Console.ReadLine()); Console.WriteLine(a + 1);', ["12"]), ["Âge ? 12", "13"]);
  assert.strictEqual(sortie("double x = double.Parse(Console.ReadLine()); Console.WriteLine(x * 2);", ["2,5"])[1], "5");
  assert.strictEqual(sortie('int n; if (int.TryParse(Console.ReadLine(), out n)) Console.WriteLine("ok " + n); else Console.WriteLine("non " + n);', ["abc"])[1], "non 0");
  assert.strictEqual(sortie('string s = Console.ReadLine(); while (!int.TryParse(s, out int v)) s = Console.ReadLine(); Console.WriteLine(s);', ["a", "b", "3"])[3], "3");
  const m = Cs.executer("double x = double.Parse(Console.ReadLine());", { scenario: { entrees: ["2.5"] } });
  assert.match(m.erreur.texte(), /FormatException[\s\S]*VIRGULE/);
  assert.strictEqual(expr("Convert.ToInt32(2.5)"), "2"); assert.strictEqual(expr("Convert.ToInt32(3.5)"), "4");
  assert.strictEqual(expr("Math.Round(2.5)"), "2"); assert.strictEqual(expr("Math.Round(3.14159, 2)"), "3,14"); assert.strictEqual(expr("Math.Pow(2, 10)"), "1024"); assert.strictEqual(expr("Math.Max(3, 7.5)"), "7,5");
  assert.strictEqual(expr("Convert.ToDouble(\"3,5\") + 1"), "4,5"); assert.strictEqual(expr("Math.Abs(-4)"), "4");
});
test("saisie interactive : le programme s'arrête, puis reprend sans changer les tirages", () => {
  const m = Cs.executer('Random r = new Random(); int s = r.Next(1, 7); Console.WriteLine(s); Console.Write("Nom ? "); string n = Console.ReadLine(); Console.WriteLine("Salut " + n);', { interactif: true });
  assert.deepStrictEqual(m.attenteSaisie, { type: "ligne" });
  const avant = m.sortie; m.donnerSaisie("Zoé");
  assert.ok(m.termine && m.sortie.startsWith(avant)); assert.match(m.sortie, /Nom \? Zoé\nSalut Zoé\n$/);
});
test("conditions, switch, boucles", () => {
  assert.deepStrictEqual(sortie('int n = 12; if (n >= 16) Console.WriteLine("a"); else if (n >= 10) Console.WriteLine("b"); else Console.WriteLine("c");'), ["b"]);
  const sw = (x) => sortie('string j = "' + x + '"; switch (j) { case "sam": case "dim": Console.WriteLine("repos"); break; case "ven": Console.WriteLine("bientôt"); break; default: Console.WriteLine("école"); break; }')[0];
  assert.deepStrictEqual([sw("dim"), sw("ven"), sw("lun")], ["repos", "bientôt", "école"]);
  assert.strictEqual(sortie('int c = 15; string m = c switch { < 10 => "bas", >= 10 and < 20 => "moyen", _ => "haut" }; Console.WriteLine(m);')[0], "moyen");
  assert.strictEqual(sortie("int s = 0; for (int i = 0; i < 10; i++) { if (i == 3) continue; if (i == 6) break; s += i; } Console.WriteLine(s);")[0], "12");
  assert.strictEqual(sortie("int i = 5; while (i > 0) { Console.Write(i); i--; } do { Console.Write(\"!\"); } while (i > 0);")[0], "54321!");
  assert.deepStrictEqual(sortie("for (int i = 1; i <= 3; i++) { for (int j = 1; j <= i; j++) Console.Write(\"*\"); Console.WriteLine(); }"), ["*", "**", "***"]);
  assert.strictEqual(sortie('foreach (char c in "abc") Console.Write(c + "."); foreach (int x in new[] { 4, 5 }) Console.Write(x);')[0], "a.b.c.45");
});
test("tableaux à une et deux dimensions, tableaux de tableaux", () => {
  assert.strictEqual(sortie("int[] t = { 5, 3, 9 }; Array.Sort(t); t[0] += 10; Console.WriteLine(t[0] + \" \" + t.Length + \" \" + t[2] + \" \" + t);")[0], "13 3 9 System.Int32[]");
  assert.deepStrictEqual(sortie("int[,] g = new int[2, 3]; for (int i = 0; i < g.GetLength(0); i++) for (int j = 0; j < g.GetLength(1); j++) g[i, j] = i * 3 + j; for (int i = 0; i < 2; i++) { for (int j = 0; j < 3; j++) Console.Write($\"{g[i, j],3}\"); Console.WriteLine(); } Console.WriteLine(g.Length);"), ["  0  1  2", "  3  4  5", "6"]);
  assert.strictEqual(sortie("char[,] g = { { 'a', 'b' }, { 'c', 'd' } }; g[1, 0] = 'z'; Console.WriteLine(\"\" + g[1, 0] + g[1, 1] + g.GetLength(1));")[0], "zd2");
  assert.strictEqual(sortie("int[][] t = new int[2][]; t[0] = new int[] { 1 }; t[1] = new int[] { 2, 3 }; Console.WriteLine(t[1][1] + t[0].Length);")[0], "4");
  assert.strictEqual(sortie("int[] a = { 1, 2 }; int[] b = a; b[0] = 9; Console.WriteLine(a[0]); string[] s = new string[2]; Console.WriteLine(s[0] == null); bool[] v = new bool[1]; Console.WriteLine(v[0]);").join(), "9,True,False");
  const m = Cs.executer("int[] t = new int[3];\nfor (int i = 0; i <= 3; i++)\n  t[i] = i;"); assert.match(m.erreur.texte(), /^Ligne 3 .*IndexOutOfRangeException.*Indice 3 .*0 à 2/s);
  assert.match(Cs.executer("int[,] t = new int[2, 3]; t[2, 0] = 1;").erreur.texte(), /pour la ligne, mais les indices vont de 0 à 1/);
});
test("méthodes : void, retour, paramètres, ref, out, surcharge, récursivité, fonctions locales", () => {
  assert.strictEqual(sortie("static int Carre(int x) { return x * x; } Console.WriteLine(Carre(5));")[0], "25");
  assert.strictEqual(sortie("Dire(\"ok\", 2); static void Dire(string m, int fois = 1) { for (int i = 0; i < fois; i++) Console.Write(m); }")[0], "okok");
  assert.strictEqual(sortie("void Echanger(ref int a, ref int b) { int t = a; a = b; b = t; } int x = 1, y = 2; Echanger(ref x, ref y); Console.WriteLine(x + \"\" + y);")[0], "21");
  assert.strictEqual(sortie("static void Div(int a, int b, out int q, out int r) { q = a / b; r = a % b; } Div(17, 5, out int q, out int r); Console.WriteLine(q + \" \" + r);")[0], "3 2");
  assert.strictEqual(sortie("static long Fact(int n) => n <= 1 ? 1 : n * Fact(n - 1); Console.WriteLine(Fact(15));")[0], "1307674368000");
  assert.strictEqual(sortie("static void Doubler(int[] t) { for (int i = 0; i < t.Length; i++) t[i] *= 2; } int[] a = { 1, 2 }; Doubler(a); Console.WriteLine(a[1]);")[0], "4");
  assert.strictEqual(sortie("static void Plus(int n) { n = n + 1; } int a = 1; Plus(a); Console.WriteLine(a);")[0], "1");
  const cl = "using System;\nnamespace Jeu\n{\n  class Program\n  {\n    static int vies = 3;\n    const double Tva = 0.21;\n    static double Max(double a, double b) { return a > b ? a : b; }\n    static int Max(int a, int b) { return a > b ? a : b; }\n    static void Main(string[] args)\n    {\n      vies--;\n      Console.WriteLine(Max(1, 2) + \" \" + Max(1.5, 2.5) + \" \" + vies + \" \" + 100 * Tva);\n    }\n  }\n}";
  assert.strictEqual(sortie(cl)[0], "2 2,5 2 21");
  assert.match(Cs.executer("static int F(int n) { return F(n + 1); } F(1);").erreur.texte(), /StackOverflowException/);
  assert.strictEqual(sortie("static int Div(int a, int b) { return a / b; } Console.WriteLine(Div(b: 2, a: 10));")[0], "5");
});
test("exceptions et try/catch", () => {
  assert.strictEqual(sortie('try { int x = int.Parse("a"); Console.WriteLine(x); } catch (FormatException) { Console.WriteLine("format"); } finally { Console.WriteLine("fin"); }').join(), "format,fin");
  assert.strictEqual(sortie('int z = 0; try { z = 1 / z; } catch (Exception e) { Console.WriteLine(e.Message); }')[0], "Tentative de division par zéro.");
  assert.match(Cs.executer("int z = 0;\nConsole.WriteLine(1 / z);").erreur.texte(), /Ligne 2 : Exception non gérée\. System\.DivideByZeroException/);
  assert.match(Cs.executer("int i = 0; while (i < 10) { }", { maxPas: 20000 }).erreur.texte(), /tourne sans fin/);
});
test("chaînes et caractères", () => {
  assert.strictEqual(sortie('string s = " Astro "; s = s.Trim(); Console.WriteLine(s.ToUpper() + s.Length + s.Substring(1, 2) + s.IndexOf("r") + s.Replace("o", "0") + s.Contains("st"));')[0], "ASTRO5st3Astr0True");
  assert.strictEqual(sortie('string[] m = "a;b;c".Split(\';\'); Console.WriteLine(m.Length + m[2]); Console.WriteLine("7".PadLeft(3, \'0\')); Console.WriteLine(char.IsDigit(\'5\')); Console.WriteLine(string.Compare("a", "b"));').join(), "3c,007,True,-1");
});
test("erreurs de compilation : codes réels", () => {
  const cas = [
    ['Console.WriteLine("a")', "CS1002"], ['Console.WriteLine("a";', "CS1026"], ["if (true) {", "CS1513"], ["int x = \"5\";", "CS0029"], ["int x = 3.5;", "CS0266"], ["decimal d = 2.5;", "CS0664"], ["Console.WriteLine(y);", "CS0103"], ["console.WriteLine(1);", "CS0103"],
    ["Console.Writeline(1);", "CS0117"], ["int x; Console.WriteLine(x);", "CS0165"], ["int x = 1; int x = 2;", "CS0128"], ["int i = 0; for (int i = 0; i < 2; i++) { }", "CS0136"], ["static int F() { } F();", "CS0161"], ["int x = 1; if (x = 2) { }", "CS0029"],
    ["string s = 'abc';", "CS1012"], ['string s = "abc;', "CS1010"], ["const int A = 1; A = 2;", "CS0131"], ["\"abc\"[0] = 'x';", "CS0200"], ["int[,] t = new int[2,2]; t[0] = 1;", "CS0022"], ["int x = 1; Console.WriteLine(x[0]);", "CS0021"], ["static void F(int a) { } F();", "CS7036"], ["static void F(int a) { } F(\"a\");", "CS1503"],
    ["Console.ReadLine(1, 2);", "CS1501"], ["break;", "CS0139"], ["int x = 1; switch (x) { case 1: Console.Write(1); case 2: break; }", "CS0163"], ["1 + 2;", "CS0201"], ["Int x = 1;", "CS0246"], ["else { }", "CS8641"], ["int t[] = new int[3];", "CS0650"], ["int[,] t = { { 1, 2 }, { 3 } };", "CS0847"], ["var x;", "CS0818"], ["bool b = \"a\" > \"b\";", "CS0019"],
    ["string s = \"a\" - 1;", "CS0019"], ["class P { void main() { } }", "CS5001"], ["class P { static void Main() { F(); } void F() { } }", "CS0120"], ["static void F(ref int a) { } int x = 1; F(x);", "CS1620"], ["int x = 5 +;", "CS1525"], ["static void F() { return 1; } F();", "CS0127"], ["static int F() { return; } F();", "CS0126"], ["int x = 1; { int y = 2; } Console.WriteLine(y);", "CS0103"],
    ["List<int> l = new List<int>();", "ATELIER"], ["Console.WriteLine(“a”);", "CS1056"], ["int 2x = 1;", "CS1001"], ["int[] t = { 1 }; t.Length = 4;", "CS0200"], ["int[] t = { 1 }; Console.WriteLine(t.length);", "CS1061"], ["int x = 0 < 1 < 2 ? 1 : 0;", "CS0019"], ["Console.WriteLine(z); int z = 1;", "CS0841"], ["int[] t = new int[2] { 1, 2, 3 };", "CS0847"],
  ];
  for (const [c, attendu] of cas) assert.strictEqual(codes(c)[0], attendu, c + " → " + codes(c));
  assert.deepStrictEqual(codes("int a = \"1\";\nint b = \"2\";\nConsole.WriteLine(a + b);"), ["CS0029", "CS0029"], "plusieurs erreurs à la fois");
  const e = new Cs.Machine("int x = 1\nConsole.WriteLine(x);").erreurs[0]; assert.strictEqual(e.ligne, 1, "le ; manquant est montré à la fin de la ligne 1");
});
test("avertissements", () => {
  assert.deepStrictEqual(avert("int x = 1;"), ["CS0219"]); assert.deepStrictEqual(avert("int x;"), ["CS0168"]);
  assert.ok(avert("int i = 0; while (i < 3); { i++; }").includes("CS0642")); assert.ok(avert("return; Console.WriteLine(1);").includes("CS0162"));
  assert.deepStrictEqual(avert("int x = 1; Console.WriteLine(x);"), []);
});
test("assignation définie (chemins)", () => {
  assert.deepStrictEqual(codes("int x; if (DateOk()) x = 1; else x = 2; Console.WriteLine(x); static bool DateOk() { return true; }"), []);
  assert.deepStrictEqual(codes("int x; bool b = Console.ReadLine() == \"a\"; if (b) x = 1; Console.WriteLine(x);"), ["CS0165"]);
  assert.deepStrictEqual(codes("static int S(int n) { while (true) { if (n > 3) return n; n++; } } S(1);"), []);
  assert.deepStrictEqual(codes("static string N(int n) { switch (n) { case 1: return \"a\"; default: return \"b\"; } } N(1);"), []);
});
test("pas à pas : étapes, variables, tableaux", () => {
  const m = Cs.executer("int s = 0;\nint[,] t = new int[2, 2];\nfor (int i = 0; i < 2; i++)\n  t[i, i] = i + 1;\nConsole.WriteLine(s);", { trace: true });
  assert.ok(m.etapes.length > 6); const f = m.etapes[m.etapes.length - 1];
  assert.ok(f.fin); assert.deepStrictEqual(f.vars.find((v) => v.nom === "t").v, { d: [2, 2], c: ["1", "0", "0", "2"] });
});
test("verifier : sortie, variable, fonction, structure", () => {
  const v = (verifs, code) => Cs.verifier({ verifs }, { code }, { detail: true });
  const S = [{ type: "sortie", scenario: { entrees: ["4"] }, attendu: ["Double : 8"], message: "x" }];
  assert.ok(v(S, 'Console.WriteLine("Un nombre ?"); int n = int.Parse(Console.ReadLine()); Console.WriteLine("Double : " + n * 2);').ok);
  assert.ok(v(S, 'Console.Write("Un nombre ? "); int n = int.Parse(Console.ReadLine()); Console.WriteLine($"Double : {n * 2}");').ok);
  assert.ok(!v(S, 'Console.WriteLine("Double : 9");').ok);
  assert.ok(!v(S, "").ok && v(S, "// rien").vide);
  assert.match(v(S, "int x = ;").message, /ne compile pas/);
  const F = [{ type: "fonction", nom: "Max3", params: ["int", "int", "int"], retour: "int", appels: [{ args: [1, 5, 2], retour: 5 }, { args: [-1, -5, -2], retour: -1 }] }];
  assert.ok(v(F, "static int Max3(int a, int b, int c) { return Math.Max(a, Math.Max(b, c)); }").ok);
  assert.match(v(F, "static int Max3(int a, int b, int c) { int m = 0; if (a > m) m = a; if (b > m) m = b; if (c > m) m = c; return m; }").message, /renvoie 0 au lieu de -1/);
  assert.match(v(F, "static int max3(int a, int b, int c) { return 1; }").message, /n'existe pas \(tu as écrit « max3 »/);
  assert.ok(v([{ type: "fonction", nom: "Remplir", params: ["int[,]", "int"], retour: "void", appels: [{ args: [[[0, 0], [0, 0]], 7], apres: { 0: [[7, 7], [7, 7]] } }] }], "static void Remplir(int[,] g, int v) { for (int i = 0; i < g.GetLength(0); i++) for (int j = 0; j < g.GetLength(1); j++) g[i, j] = v; }").ok);
  assert.ok(v([{ type: "variable", nom: "notes", typ: "int[]", valeur: [1, 2] }, { type: "structure", contient: "for" }, { type: "structure", contient: "while", max: 0 }], "int[] notes = new int[2]; for (int i = 0; i < 2; i++) notes[i] = i + 1;").ok);
  assert.ok(v([{ type: "variable", nom: "p", typ: "double", valeur: 0.3 }], "double p = 0.1 + 0.2;").ok);
});

// ---------------------------------------------------------------- Option « objets » (planète POO des 6e). Résultats vérifiés avec le vrai compilateur C# (.NET 8).
const O = { objets: true };
const sortieO = (c) => { const m = Cs.executer(c, O); assert.ok(!m.erreur, m.erreur && m.erreur.texte()); return m.lignesSortie().filter((l) => l); };
const codesO = (c) => new Cs.Machine(c, O).erreurs.map((e) => e.code);
const ROBOT = "class Robot { public string Nom { get; } public int X { get; protected set; } private int vie = 100; public static int Nombre; public Robot(string nom) { Nom = nom; Nombre++; } public virtual void Avancer(int n) { X += n; } public void Subir(int d) { vie = Math.Max(0, vie - d); } public int Vie { get { return vie; } } }";
test("objets : références, attributs, méthodes, constructeurs, static", () => {
  assert.deepStrictEqual(sortieO('Robot a = new Robot("R2"); Robot b = a; Robot c = new Robot("Bip"); b.Avancer(3); c.Subir(130); Console.WriteLine($"{a.X} {c.X} {a == b} {c.Vie} {Robot.Nombre}"); ' + ROBOT), ["3 0 True 0 2"]);
  assert.strictEqual(Cs.executer("Robot r = null; r.Avancer(1); " + ROBOT, O).erreur.nom || /NullReference/.test(Cs.executer("Robot r = null; r.Avancer(1); " + ROBOT, O).erreur.texte()) && "NullReferenceException", "NullReferenceException");
});
test("objets : erreurs de compilation", () => {
  for (const [c, attendu] of [["Robot r = new Robot();", "CS7036"], ['new Robot("a").vie = 3;', "CS0122"], ['new Robot("a").X = 3;', "CS0272"], ['new Robot("a").Nom = "b";', "CS0200"], ['new Robot("a").Tirer();', "CS1061"], ["Robot.Avancer(2);", "CS0120"], ["Robto r = null;", "CS0246"]]) assert.strictEqual(codesO(c + "\n" + ROBOT)[0], attendu, c);
  assert.ok(codesO("abstract class F { public abstract int A(); } class C : F { }").includes("CS0534"));
  assert.deepStrictEqual(new Cs.Machine("class A { }", {}).erreurs.map((e) => e.code).slice(0, 1).length, 1, "sans l'option, le C# des 5e refuse toujours");
});
test("objets : héritage, polymorphisme, interface, enum, listes, dictionnaires", () => {
  assert.deepStrictEqual(sortieO('List<Robot> l = new List<Robot> { new Robot("a"), new Fusee("b") }; foreach (Robot r in l) r.Avancer(2); Console.WriteLine($"{l[0].X} {l[1].X} {l[1] is Fusee} {l.Count}"); class Fusee : Robot { public Fusee(string n) : base(n) { } public override void Avancer(int n) { base.Avancer(n * 3); } } ' + ROBOT), ["2 6 True 2"]);
  assert.deepStrictEqual(sortieO('Dictionary<string, int> d = new Dictionary<string, int>(); d["a"] = 1; d["a"] += 4; Console.WriteLine($"{d["a"]} {d.ContainsKey("b")} {(int)E.B} {E.B}"); IDire x = new P(); x.Dire(); enum E { A, B } interface IDire { void Dire(); } class P : IDire { public void Dire() { Console.WriteLine("ok"); } }'), ["5 False 1 B", "ok"]);
});
test("objets : mémoire (pas à pas) et diagramme de classes", () => {
  const m = Cs.executer('Robot a = new Robot("R2");\nRobot b = a;\nb.Subir(30);\n' + ROBOT, { objets: true, trace: true }), f = m.etapes[m.etapes.length - 1];
  assert.strictEqual(f.tas.length, 1); assert.deepStrictEqual(f.vars.map((v) => v.v), [{ ref: 1, c: "Robot" }, { ref: 1, c: "Robot" }]);
  assert.deepStrictEqual(f.tas[0].champs.find((c) => c[0] === "vie").slice(1), ["70", "private"]);
  const d = Cs.diagramme(m).find((t) => t.nom === "Robot");
  assert.ok(d.attributs.some((a) => a.nom === "vie" && a.acces === "private") && d.methodes.some((x) => x.ctor) && d.methodes.some((x) => x.nom === "Avancer" && x.virt));
});
test("objets : verifier (classe, test, refus, arène)", () => {
  const v = (verifs, code, plus) => Cs.verifier({ objets: true, verifs, ...plus }, { code }, { detail: true });
  assert.ok(v([{ type: "classe", nom: "Robot", membres: [{ g: "champ", nom: "vie", t: "int", acces: "private" }, { g: "propriete", nom: "Nom", t: "string", ecriture: "aucune" }, { g: "constructeur", params: ["string"] }] }, { type: "test", code: 'Robot r = new Robot("z"); r.Avancer(4); Console.WriteLine(r.X);', attendu: ["4"] }, { type: "refus", code: 'new Robot("z").vie = 1;' }], ROBOT).ok, "une classe seule se corrige sans programme principal");
  assert.match(v([{ type: "classe", nom: "Robot", membres: [{ g: "methode", nom: "Avance", params: ["int"] }] }], ROBOT).message, /tu as écrit « Avancer »/);
  const arene = { largeur: 6, hauteur: 2, roles: { Robot: { nom: "Nom" } }, decor: [{ x: 2, y: 0, i: "💎", r: "cristal" }, { x: 5, y: 0, i: "☄️", r: "mur" }, { x: 4, y: 0, i: "🏁", r: "but" }] };
  const A = (c) => v([{ type: "arene", message: "x" }], 'Robot r = new Robot("z");\n' + c + "\nclass Robot { public string Nom; public int X; public int Y; public Robot(string n) { Nom = n; } }", { arene });
  assert.ok(A("r.X = 4;").ok, "le cristal est ramassé au passage"); assert.match(A("r.X = 3;").message, /personne n'est sur/); assert.match(A("r.X = 5; r.X = 4;").message, /percute/); assert.match(A("r.Y = 1; r.X = 4; r.Y = 0;").message, /ramasser/); assert.match(A("r.X = 9;").message, /percute|sort/);
});
test("portée : une fonction locale static ne voit pas les variables du programme (CS8421)", () => {
  const e = (c) => Cs.executer(c).erreurs.map((x) => x.code + ":" + x.ligne).join();
  assert.strictEqual(e("int d = 5;\nstatic int P()\n{\n    return d * 2;\n}\nConsole.WriteLine(P());"), "CS8421:4");
  assert.strictEqual(e("int d = 5;\nstatic void P() { d = 3; }\nP();\nConsole.WriteLine(d);"), "CS8421:2");
  assert.strictEqual(e("const int K = 3;\nstatic int P() { return K; }\nstatic int Q() { return P(); }\nConsole.WriteLine(Q());"), "", "constantes et fonctions static restent visibles");
  assert.strictEqual(e("int d = 5;\nint P() { return d; }\nConsole.WriteLine(P());"), "", "sans static, la variable est visible");
  assert.strictEqual(e("int P() { return 1; }\nstatic int Q() { return P(); }\nConsole.WriteLine(Q());"), "CS8421:2");
  assert.strictEqual(e("class Program\n{\n    static int vies = 3;\n    static void Perdre() { vies--; }\n    static void Main() { Perdre(); Console.WriteLine(vies); }\n}"), "", "champ static partagé");
});
test("commentaire placé sur une méthode", () => {
  const n = (c) => Cs.structure(c)["commentaire:F"] || 0, f = "static int F(int a)\n{\n    return a;\n}\nConsole.WriteLine(F(1));";
  assert.strictEqual(n(f), 0); assert.strictEqual(n("// Renvoie la valeur reçue\n" + f), 1); assert.strictEqual(n("/* Renvoie le nombre\n   sans le changer */\n\n" + f), 1);
  assert.strictEqual(n("// Écris ton programme ici\n" + f), 0); assert.strictEqual(n("// ma fonction\n" + f), 0); assert.strictEqual(n("// int a = F(3) + F(4);\n" + f), 0);
  assert.strictEqual(n("int z = 1; // une variable qui ne sert pas\n" + f + " Console.WriteLine(z);"), 0); assert.strictEqual(n('string u = "// pas un vrai commentaire du tout";\n' + f + " Console.Write(u);"), 0);
});
test("entraînements : le programme de départ, laissé tel quel, ne rapporte aucun point", () => {
  const fs = require("fs"), path = require("path"), dossier = path.join(__dirname, "../modules/programmation/contenu/csharp"), avant = global.AstroCsharp; global.AstroCsharp = Cs;
  const E = require("../modules/theorie/js/moteur/theorie-engine.js"), gratuits = []; let nb = 0;
  for (const f of fs.readdirSync(dossier).filter((x) => /-e\d+\.json$/.test(x))) for (const t of JSON.parse(fs.readFileSync(path.join(dossier, f), "utf8")).taches) {
    if (t.type !== "programme") continue;
    nb++; if (E.gradeTask(t, { code: t.depart || "" }).score) gratuits.push(f + "/" + t.id);
  }
  global.AstroCsharp = avant; assert.ok(nb > 50); assert.deepStrictEqual(gratuits, []);
});
test("structure « attribut-lu » : lire un attribut d'un objet compte, le remplir ou le déclarer non", () => {
  const lu = (c) => Cs.verifier({ objets: true, verifs: [{ type: "structure", contient: "attribut-lu", min: 1 }] }, { code: c + "\nclass Sac { public int Billes; }" }, {}).ok;
  assert.ok(!lu("Sac s = new Sac(); s.Billes = 3; Console.WriteLine(3);"));
  assert.ok(lu("Sac s = new Sac(); s.Billes = 3; Console.WriteLine($\"{s.Billes}\");"));
  assert.ok(lu("Sac s = new Sac(); int t = 0; t += s.Billes; Console.WriteLine(t);"));
});
// Rendre le programme de départ sans y toucher ne rapporte rien : une vérification déjà vraie au départ doit être une garde.
// Entraînements : fichiers publics ; formatifs et sommatifs : TheorieExercices.gs (privé), s'il est présent.
test("planète POO : aucun programme de départ ne rapporte de points", () => {
  const fs = require("fs"), path = require("path"), E = require("../modules/theorie/js/moteur/theorie-engine.js");
  globalThis.AstroCsharp = globalThis.AstroCsharp || Cs;
  const dossier = path.join(__dirname, "../modules/programmation/contenu/poo"), prive = path.join(__dirname, "../apps-script/theorie/TheorieExercices.gs"), exercices = {};
  for (const f of fs.readdirSync(dossier)) if (/^poo-\d\d-e\d+\.json$/.test(f)) exercices[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(dossier, f), "utf8"));
  if (fs.existsSync(prive)) {
    const c = {}; require("vm").runInNewContext(fs.readFileSync(prive, "utf8"), c);
    for (const [id, ex] of [...Object.entries(c.THEORIE_FORMATIFS_PRIVES), ...Object.entries(c.THEORIE_SOMMATIFS_PRIVES)]) if (id.startsWith("poo-")) exercices[id] = ex;
  } else console.warn("(TheorieExercices.gs absent : épreuves de la planète POO non contrôlées)");
  let vus = 0; const fautes = [];
  for (const [id, ex] of Object.entries(exercices)) for (const t of ex.taches || []) {
    if (t.type !== "programme" || !t.depart) continue;
    vus++; const r = E.gradeTask(t, { code: t.depart });
    if (r.ok || r.score > 0) fautes.push(`${id}/${t.id} : ${r.score} point(s) sur ${t.points}`);
  }
  assert.deepStrictEqual(fautes, []); assert.ok(vus >= 40, vus + " programmes de départ contrôlés");
});
test("compatible avec Apps Script : pas de champ de classe, de ?. ni de littéral 10n", () => {
  const s = require("fs").readFileSync(require.resolve("../modules/programmation/js/moteur/astro-csharp.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  assert.ok(!/\?\.[a-zA-Z(\[]/.test(s.replace(/"[^"]*"/g, '""')) && !/[^\w"]\d+n\b/.test(s.replace(/"[^"]*"/g, '""')));
});
console.log(n + " tests C# réussis.");
