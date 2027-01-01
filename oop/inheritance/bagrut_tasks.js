// made by units/engine.py from units/inheritance.py: change it there
"use strict";
const EX = [
 {
  "id": "b26-11a",
  "stars": 3,
  "title": "1. הבנאים החסרים ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2026, שאלון 899271, שאלה 11, סעיף א</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2026/6/HEB/899271.pdf#page=22\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>השלימו את ארבעת הבנאים ואת <code class=\"ltr\" dir=\"ltr\">ToString</code> של <code class=\"ltr\" dir=\"ltr\">Son</code>, כך שהקוד הזה ידפיס בדיוק את מה שכתוב לידו. אסור להוסיף פעולות.<br><br><code class=\"ltr\" dir=\"ltr\">Father x1 = new Father();</code> ← <code class=\"ltr\" dir=\"ltr\">st=1, num=9</code><br><code class=\"ltr\" dir=\"ltr\">Father x2 = new Father(3);</code> ← <code class=\"ltr\" dir=\"ltr\">st=1, num=3</code><br><code class=\"ltr\" dir=\"ltr\">Father x3 = new Son(5, &#x27;A&#x27;);</code> ← <code class=\"ltr\" dir=\"ltr\">st=2, num=5, ch=A</code><br><code class=\"ltr\" dir=\"ltr\">Father x4 = new Son(7);</code> ← <code class=\"ltr\" dir=\"ltr\">st=2, num=7, ch=Z</code><br><br>כל עצם מודפס מיד אחרי שנוצר.",
  "given": "",
  "skeleton": "public class Father\n{\n    private static int st = 0;\n    protected int num;\n    public Father()\n    {\n        \n    }\n    public Father(int num)\n    {\n        \n    }\n    public override string ToString() { return \"st=\" + st + \", num=\" + num; }\n}\n\npublic class Son : Father\n{\n    private char ch;\n    public Son(int num, char ch)\n    {\n        \n    }\n    public Son(int num)\n    {\n        \n    }\n    public override string ToString()\n    {\n        return \"\";\n    }\n}\n",
  "step": "<code class=\"ltr\" dir=\"ltr\">st</code> השתנה רק ביצירה הראשונה והשלישית. <code class=\"ltr\" dir=\"ltr\">st</code> פרטי ב-<code class=\"ltr\" dir=\"ltr\">Father</code>, ולכן רק בנאי של <code class=\"ltr\" dir=\"ltr\">Father</code> יכול להגדיל אותו. לאיזה בנאי של <code class=\"ltr\" dir=\"ltr\">Father</code> קורא כל בנאי של <code class=\"ltr\" dir=\"ltr\">Son</code>?",
  "tests": [
   [
    "Father x1 = new Father();\nConsole.WriteLine(x1);\nFather x2 = new Father(3);\nConsole.WriteLine(x2);",
    "st=1, num=9\nst=1, num=3",
    "רק הבנאי הריק מגדיל את st."
   ],
   [
    "Father x1 = new Father();\nFather x3 = new Son(5, 'A');\nConsole.WriteLine(x3);\nFather x4 = new Son(7);\nConsole.WriteLine(x4);",
    "st=2, num=5, ch=A\nst=2, num=7, ch=Z"
   ],
   [
    "Father a = new Son(4, 'Q');\nConsole.WriteLine(a);\nFather b = new Son(6);\nConsole.WriteLine(b);",
    "st=1, num=4, ch=Q\nst=1, num=6, ch=Z",
    "גם כשהבן נוצר ראשון."
   ]
  ],
  "need": [
   [
    "^(?![\\s\\S]*(protected|public)\\s+static\\s+int\\s+st)",
    "st צריך להישאר פרטי."
   ],
   [
    "base\\s*\\.\\s*ToString",
    "ב-Son משתמשים ב-ToString של Father, עם base.ToString()."
   ]
  ]
 }
];
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DEFAULT_LANG = "cs", LANGS = { cs: "C#" };   // C# only: the page hides the language buttons
const langOf = () => "cs", LX = (s) => String(s), TOTAL = EX.length;
const skeleton = (ex) => ex.skeleton;
const KIND = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה מהמערך", mem: "מערך גדול מדי", null: "NullReferenceException", empty: "התור או המחסנית ריקים", noret: "לא הוחזר ערך", cast: "InvalidCastException", crash: "שגיאה" };
// Returns {ok, html}. The pupil's code first (line numbers stay right), then the given classes, then one hidden method for each check.
function grade(ex, code) {
  const bad = (m) => ({ ok: false, html: '<div class="say wrong">' + m + "</div>" });
  const lines = code.split("\n").length, hid = (k) => `public static void T__${k}()\n{\n${ex.tests[k][0]}\n}\n`;
  const err = (e, pre) => bad(`${pre}${e.line && e.line <= lines ? " (שורה " + e.line + ")" : ""}:<br><b>${esc(e && e.message || e)}</b>`);
  const clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
  let comp;
  try { CsMini.compile(code + "\n" + ex.given); } catch (e) { return err(e, "❌ הקוד לא מתקמפל"); }
  for (const [re, msg] of ex.need) if (!new RegExp(re).test(clean)) return bad("❌ " + msg);
  try { comp = CsMini.compile(code + "\n" + ex.given + "\n" + ex.tests.map((t, k) => hid(k)).join("")); } catch (e) { return err(e, "❌ הקוד שלכם מתקמפל, אבל הבדיקה לא הצליחה להשתמש בו. בדקו שהשמות והטיפוסים הם בדיוק כמו בתרגיל"); }
  let run; try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let first = null;
  ex.tests.forEach(([src, exp, tip], k) => {
    const r = run("T__" + k, []), got = r.ok ? r.out.replace(/\s+$/, "") : KIND[r.kind] || r.kind, pass = r.ok && got === exp;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr" style="white-space:pre-wrap;text-align:left">${esc(src)}</td><td class="ltr" style="white-space:pre-wrap">${esc(exp)}</td><td class="ltr ${pass ? "yes" : "no"}" style="white-space:pre-wrap">${esc(got || "לא הודפס כלום")} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !first) first = { r, tip };
  });
  const table = `<div class="tscroll"><table class="trace"><tr><th>הבדיקה</th><th>צריך להדפיס</th><th>אצלכם</th></tr>${rows.join("")}</table></div>`;
  if (!first) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const kind = first.r.ok ? "" : first.r.kind;
  const hint = kind === "stack" ? "🔁 הרקורסיה לא נעצרת. בדקו את תנאי העצירה, ושכל קריאה מתקרבת אליו." : kind === "loop" ? "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה."
    : kind === "null" ? "🕳️ פניתם אל null, כלומר אל עצם שלא קיים. בדקו לפני הפנייה שהוא לא null." + (first.tip ? " 💡 " + first.tip : "") : "💡 " + (first.tip || ex.step);
  return { ok: false, html: `<div class="say wrong">✗ אחת הבדיקות נכשלה (ראו בטבלה).<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, TOTAL, grade, esc, skeleton, LX, LANGS, DEFAULT_LANG, langOf };
