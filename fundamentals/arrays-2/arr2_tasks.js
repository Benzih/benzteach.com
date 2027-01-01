// arr2_tasks.js: three exercises and the grader of arr1_tasks.js. Made by mk_arr2.py, do not edit here.
"use strict";
// One isolated code piece between Hebrew words (lesson 15.12: never inside ( ), never beside : or /).
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EXL = (...l) => `<div class="exl" dir="ltr">${l.join("<br>")}</div>`;
// tests: [args, expected, isBase, hint]. hint = what to say when THIS test is the first one that fails.
// mut: the method is void and changes the array; the test compares the array after the call.
// prints: the method is void and prints; the test compares what was printed. free: any way of solving is right (helper methods too).
const EX = [
 { id: "average", parts: [1], free: true, title: "1. ממוצע המערך",
   text: `לכתוב פעולה שמקבלת מערך של מספרים שלמים, ומחזירה את הממוצע של המספרים שבו.<br>למשל, הסכום הוא 39 ויש 6 מספרים, ולכן יוחזר 6.5${EXL("{4, 9, 2, 7, 12, 5} → 6.5")}<br>שימו לב: הממוצע יכול להיות מספר לא שלם. אפשר להניח שהמערך לא ריק.`,
   rt: "double", ps: "int[] arr", name: "average",
   tests: [[[[8]], 8, 1], [[[2, 4, 6]], 4],
           [[[4, 9, 2, 7, 12, 5]], 6.5, 0, `חילוק של שני מספרים שלמים נותן מספר שלם, והחלק שאחרי הנקודה נמחק. צריך שאחד מהם יהיה ${C("double")}.`],
           [[[1, 2]], 1.5, 0, `חילוק של שני מספרים שלמים נותן מספר שלם, והחלק שאחרי הנקודה נמחק. צריך שאחד מהם יהיה ${C("double")}.`], [[[-3, 0, 1, 0]], -0.5]],
   base: "במערך עם איבר אחד, הממוצע הוא האיבר הזה.", step: `מחשבים את סכום כל האיברים, ואחרי הלולאה מחלקים אותו במספר האיברים ${C("arr.length")}.` },
 { id: "difference", parts: [1], free: true, title: "2. ההפרש בין הגדול לקטן",
   text: `לכתוב פעולה שמקבלת מערך של מספרים שלמים, ומחזירה את המספר הגדול ביותר פחות המספר הקטן ביותר.<br>למשל, הגדול ביותר הוא 12 והקטן ביותר הוא 2, ולכן יוחזר 10${EXL("{4, 9, 2, 7, 12, 5} → 10")}<br>אפשר להניח שהמערך לא ריק.`,
   rt: "int", ps: "int[] arr", name: "difference",
   tests: [[[[6]], 0, 1], [[[4, 9, 2, 7, 12, 5]], 10, 0, `הקטן ביותר צריך להתחיל מהאיבר הראשון ${C("arr[0]")} ולא מ-0, אחרת הוא נשאר 0.`],
           [[[1, 5, 20]], 19, 0, "האיבר האחרון לא נבדק? הלולאה צריכה לעבור על כל המערך."],
           [[[-5, -2, -9]], 7, 0, `כשכל האיברים שליליים, מקסימום שמתחיל מ-0 נשאר 0. התחילו אותו מהאיבר הראשון ${C("arr[0]")}.`], [[[3, 3, 3]], 0], [[[30, 20, 10]], 20]],
   base: "במערך עם איבר אחד, הוא גם הגדול וגם הקטן, ולכן ההפרש הוא 0.", step: `שומרים שני משתנים, הגדול והקטן, ושניהם מתחילים מ-${C("arr[0]")}. עוברים על המערך, מעדכנים את שניהם, ובסוף מחזירים את הגדול פחות הקטן.` },
 { id: "product", parts: [1], free: true, prints: true, title: "3. זוגיים כפול אי-זוגיים",
   text: `לכתוב פעולה שמקבלת מערך של מספרים שלמים, ומחשבת שני סכומים: סכום המספרים הזוגיים וסכום המספרים האי-זוגיים. הפעולה <b>מדפיסה</b> את המכפלה של שני הסכומים, ולא מחזירה כלום.<br>למשל, סכום הזוגיים הוא 6 וסכום האי-זוגיים הוא 9, ולכן יודפס 54${EXL("{3, 4, 5, 2, 1} → 54", "(4 + 2) * (3 + 5 + 1) = 54")}<br>מדפיסים רק את המספר, בלי מילים.`,
   rt: "void", ps: "int[] arr", name: "printProduct",
   tests: [[[[2, 3]], "6", 1], [[[3, 4, 5, 2, 1]], "54", 0, "הסכומים צריכים להתחיל מ-0, והכפל נעשה רק אחרי שהלולאה סיימה לחבר."],
           [[[2, 4, 6]], "0", 0, "אין כאן מספרים אי-זוגיים, ולכן הסכום שלהם הוא 0 וגם המכפלה היא 0."],
           [[[-3, 2]], "-6", 0, `במספר שלילי השארית שלילית, ${C("-3 % 2")} הוא ${C("-1")}. לכן אי-זוגי בודקים עם ${C("!= 0")} ולא עם ${C("== 1")}.`], [[[10, 1, 10, 1]], "40"]],
   base: "יש מספר זוגי אחד ומספר אי-זוגי אחד, והתוצאה היא המכפלה שלהם.", step: `שני סכומים שמתחילים מ-0. על כל איבר בודקים אם ${C("arr[i] % 2 == 0")}, ומוסיפים אותו לסכום המתאים. אחרי הלולאה מדפיסים את המכפלה.` },
];
const PARTS = [["Rec", "ברקורסיה", "הפעולה חייבת לקרוא לעצמה, בלי לולאות"], ["Loop", "בלולאה", "בלי רקורסיה, עם לולאת for או while"]];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages (Benzi TG 21.12 06:57Z: «כפתור החלפה בין גאווה לסי שארפ», the class has students in both).
// The exercises are written once (Java names, camelCase); C# gets the same name in PascalCase, bool for boolean,
// arr.Length / Math.Abs for arr.length / Math.abs - in signatures, starter code, hints and the compiler dialect.
const DEFAULT_LANG = "java";
const LANGS = { cs: "C#", java: "Java" };
const langOf = (v) => (v === "cs" || v === "java" ? v : DEFAULT_LANG);
const nameIn = (n, lang) => (langOf(lang) === "java" ? n[0].toLowerCase() : n[0].toUpperCase()) + n.slice(1);
const tyIn = (t, lang) => (langOf(lang) === "java" ? t.replace(/\bbool\b/g, "boolean") : t.replace(/\bboolean\b/g, "bool"));
const MATH = [["Abs", "abs"], ["Max", "max"], ["Min", "min"]];
// code words inside a Hebrew text / hint, in the active language
function LX(s, lang) {
  s = String(s);
  if (langOf(lang) === "java") { s = s.replace(/\.Length\b/g, ".length"); for (const [c, j] of MATH) s = s.split("Math." + c + "(").join("Math." + j + "(").split("Math." + c + ")").join("Math." + j + ")"); }
  else { s = s.replace(/\.length\b(?!\()/g, ".Length"); for (const [c, j] of MATH) s = s.split("Math." + j + "(").join("Math." + c + "(").split("Math." + j + ")").join("Math." + c + ")"); }
  return s;
}
const fname = (ex, pi, lang) => nameIn(ex.name, lang) + (ex.parts.length > 1 ? PARTS[pi][0] : "");
const sigOf = (ex, pi, lang) => `${tyIn(ex.rt, lang)} ${fname(ex, pi, lang)}(${tyIn(ex.ps, lang)})`;
const skeleton = (ex, pi, lang) => `public static ${sigOf(ex, pi, lang)}\n{\n    \n}\n`;
const pkey = (ex, pi) => ex.id + ":" + pi;
const TOTAL = EX.reduce((a, e) => a + e.parts.length, 0);
function fmt(v) {
  if (Array.isArray(v)) return "{" + v.map(fmt).join(", ") + "}";
  if (typeof v === "number" && !Number.isInteger(v)) return String(Math.round(v * 1e9) / 1e9);
  if (typeof v === "boolean") return v ? "true" : "false";
  return String(v);
}
function call(ex, pi, args, lang) { return fname(ex, pi, lang) + "(" + args.map(fmt).join(", ") + ")"; }
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/"(\\.|[^"\\])*"/g, '""'); }
function same(got, exp) {
  if (typeof exp === "number" && typeof got === "number") return Math.abs(got - exp) < 1e-9;
  if (Array.isArray(exp)) return Array.isArray(got) && got.length === exp.length && got.every((x, i) => same(x, exp[i]));
  return got === exp;
}
const copy = (a) => a.map((x) => (Array.isArray(x) ? x.slice() : x));

// Returns {ok, html}. Pure function of the code: the page and the tests both use it.
function grade(ex, pi, code, lang) {
  lang = langOf(lang); const JAVA = lang === "java";
  let fn = fname(ex, pi, lang); const bad = (m) => ({ ok: false, html: '<div class="say wrong">' + m + "</div>" });
  if (!ex.parts.includes(pi)) return bad("❌ לתרגיל הזה אין חלק כזה.");
  let comp;
  try { comp = CsMini.compile(code, JAVA ? { lang: "java" } : undefined); }
  catch (e) {
    if (e && e.cs) return bad(`❌ הקוד לא מתקמפל${e.line ? " (שורה " + e.line + ")" : ""}:<br><b>${esc(e.message)}</b>`);
    return bad("❌ הקוד לא מתקמפל: " + esc(e && e.message || e));
  }
  if (!comp.methods[fn]) fn = CsMini.sameShape(comp, ex.rt, ex.ps) || fn;   // any name will do
  const m = comp.methods[fn];
  if (!m) return bad(`❌ לא מצאתי פעולה בשם <code class="ltr">${fn}</code>. כתבו פעולה עם החתימה <code class="ltr">${sigOf(ex, pi, lang)}</code>. אם יש בקוד כמה פעולות כאלה, זו שבודקים צריכה את השם הזה.`);
  const canon = (t) => tyIn(t, "cs");   // CsMini reports boolean as bool
  const want = ex.ps.split(",").map((s) => canon(s.trim().split(/\s+/)[0]));
  if (m.params.length !== want.length || m.params.some((q, i) => canon(q.type) !== want[i]) || canon(m.rt) !== canon(ex.rt))
    return bad(`❌ החתימה של הפעולה צריכה להיות <code class="ltr">${sigOf(ex, pi, lang)}</code>.`);
  const clean = stripComments(code);
  for (const [op, msg] of ex.forbid || []) if (clean.includes(op)) return bad("❌ " + msg + ".");
  if (pi === 0 && !m.recursive) return bad("❌ הפעולה לא קוראת לעצמה. בחלק הזה צריך לפתור ברקורסיה: איפה הקריאה ל-" + fn + " בתוך " + fn + "?");
  if (pi === 0 && m.hasLoop) return bad("❌ בחלק הזה פותרים ברקורסיה, בלי לולאה בתוך " + fn + ".");
  if (pi === 1 && !ex.free && m.recursive) return bad("❌ בחלק הזה פותרים בלולאה, בלי שהפעולה תקרא לעצמה.");
  if (pi === 1 && !ex.free && !m.usesLoop) return bad("❌ בחלק הזה צריך לולאת for או while שעוברת על המערך.");
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let firstFail = null;
  for (const [args, exp, isBase, tip] of ex.tests) {
    const a = copy(args), r = run(fn, a);
    let pass = false, gotTxt, changed = false;
    if (r.ok && ex.mut) { pass = same(a[0], exp); gotTxt = fmt(a[0]); }
    else if (r.ok && ex.prints) {
      const o = String(r.out).trim(); pass = o === exp; gotTxt = o ? o.replace(/\s*\n\s*/g, " ⏎ ") : "לא הודפס כלום";
      changed = a.some((x, i) => Array.isArray(x) && !same(x, args[i])); if (changed) { pass = false; gotTxt += " (והמערך השתנה)"; }
    }
    else if (r.ok) {
      pass = same(r.value, exp); gotTxt = r.value === undefined ? "לא הוחזר ערך" : fmt(r.value);
      changed = a.some((x, i) => Array.isArray(x) && !same(x, args[i]));
      if (changed) { pass = false; gotTxt += " (והמערך השתנה)"; }
    }
    else gotTxt = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה מהמערך", mem: "מערך גדול מדי", null: "null", noret: "לא הוחזר ערך", crash: "שגיאה" }[r.kind] || r.kind;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(call(ex, pi, args, lang))}</td><td class="ltr">${esc(fmt(exp))}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !firstFail) firstFail = { r, args, exp, isBase, tip, changed, after: a };
  }
  const table = `<div class="tscroll"><table class="trace"><tr><th>קריאה</th><th>${ex.prints ? "צריך להדפיס" : "צריך להחזיר"}</th><th>${ex.prints ? "הפעולה שלכם הדפיסה" : "הפעולה שלכם החזירה"}</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const f = firstFail; let hint;
  if (!f.r.ok && f.r.kind === "stack") hint = pi === 0 ? `🔁 הרקורסיה לא נעצרת. בדקו את תנאי העצירה, ושכל קריאה מתקרבת אליו, למשל ${C("i + 1")} ולא i. ` + ex.base : "הקוד נכנס לעומק גדול מדי.";
  else if (!f.r.ok && f.r.kind === "loop") hint = "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה בתוך הלולאה.";
  else if (!f.r.ok && f.r.kind === "index") hint = `📏 פניתם למקום שלא קיים במערך. המקומות במערך הם מ-0 ועד ${C("arr.length - 1")} בלבד. בדקו את התנאי של הלולאה, ${C("i &lt; arr.length")} ולא ${C("i &lt;= arr.length")}, ובדקו כל פנייה ל-${C("arr[i + 1]")}. ` + (pi === 0 ? ex.base : "");
  else if (!f.r.ok && f.r.kind === "noret") hint = JAVA ? "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-Java זו שגיאת קומפילציה: «missing return statement»."
                                                    : "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-C# זו שגיאת קומפילציה: «not all code paths return a value».";
  else if (!f.r.ok && f.r.kind === "div0") hint = "יש חלוקה ב-0. בדקו מה המכנה בקריאה הזו.";
  else if (f.changed) hint = "הפעולה שינתה את המערך שקיבלה. בתרגיל הזה רק קוראים מהמערך, לא כותבים לתוכו.";
  else if (ex.mut && f.r.ok && same(f.after[0], f.args[0]) && !same(f.exp, f.args[0])) hint = "💡 " + ex.unchanged;
  else if (ex.prints && f.r.ok && !String(f.r.out).trim()) hint = `💡 הפעולה לא הדפיסה כלום. כאן לא מחזירים ערך, אלא מדפיסים עם ${C(JAVA ? "System.out.println" : "Console.WriteLine")}.`;
  else if (ex.prints && f.r.ok && /\n/.test(String(f.r.out).trim())) hint = "💡 הודפסה יותר משורה אחת. ההדפסה צריכה להיות פעם אחת, אחרי הלולאה.";
  else if (ex.prints && f.r.ok && /[^\d\s.-]/.test(String(f.r.out))) hint = "💡 מדפיסים רק את המספר, בלי מילים לפניו או אחריו.";
  else if (f.tip) hint = "💡 " + f.tip;
  else if (f.isBase && ex.base) hint = "💡 המקרה הפשוט ביותר נכשל. " + ex.base;
  else hint = "💡 " + (f.isBase ? "" : "המקרים הפשוטים עובדים, אבל הצעד הכללי לא. ") + ex.step;
  hint = LX(hint, lang);
  const what = ex.mut ? `אחרי <span class="ltr">${esc(call(ex, pi, f.args, lang))}</span> המערך צריך להיות <span class="ltr">${esc(fmt(f.exp))}</span>.`
                      : `<span class="ltr">${esc(call(ex, pi, f.args, lang))}</span> ${ex.prints ? "צריך להדפיס" : "צריך להחזיר"} <span class="ltr">${esc(fmt(f.exp))}</span>.`;
  return { ok: false, html: `<div class="say wrong">✗ ${what}<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, PARTS, TOTAL, grade, fname, pkey, esc, fmt, skeleton, sigOf, LX, LANGS, DEFAULT_LANG };
