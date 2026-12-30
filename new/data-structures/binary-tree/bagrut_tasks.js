// made by units/engine.py from units/binary-tree.py: change it there
"use strict";
const EX = [
 {
  "id": "b22-7",
  "stars": 3,
  "title": "1. מילה מהשורש ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2022, שאלון 899381, שאלה 7</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2022/6/HEB/899381.pdf#page=14\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">WordFromRoot</code> שמקבלת עץ של תווים, לא ריק, ומחרוזת str עם תו אחד לפחות. הפעולה מחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם יש מסלול ש<b>מתחיל בשורש</b> ויורד בעץ, והתווים שלו ברצף הם בדיוק str. המסלול לא חייב להסתיים בעלה. הפעולה <code class=\"ltr\" dir=\"ltr\">EraseFirst</code> כבר נתונה.",
  "given": "public static string EraseFirst(string str)   // המחרוזת בלי התו הראשון\n{\n    string s = \"\";\n    for (int i = 1; i < str.Length; i++)\n        s += str[i];\n    return s;\n}",
  "skeleton": "public static bool WordFromRoot(BinNode<char> tree, string str)\n{\n    \n}\n",
  "step": "אם העץ ריק, או שהתו בצומת שונה מהתו הראשון, <code class=\"ltr\" dir=\"ltr\">false</code>. אם זה היה התו האחרון, <code class=\"ltr\" dir=\"ltr\">true</code>. אחרת ממשיכים עם שאר המילה, משמאל <b>או</b> מימין.",
  "tests": [
   [
    "Console.WriteLine(WordFromRoot(new BinNode<char>(new BinNode<char>(new BinNode<char>(null, 'p', null), 'n', null), 'h', new BinNode<char>(new BinNode<char>(null, 'u', null), 'e', new BinNode<char>(new BinNode<char>(null, 'p', new BinNode<char>(null, 'u', null)), 'l', null))), \"help\"));",
    "True",
    "המסלול לא חייב להסתיים בעלה."
   ],
   [
    "Console.WriteLine(WordFromRoot(new BinNode<char>(new BinNode<char>(new BinNode<char>(null, 'p', null), 'n', null), 'h', new BinNode<char>(new BinNode<char>(null, 'u', null), 'e', new BinNode<char>(new BinNode<char>(null, 'p', new BinNode<char>(null, 'u', null)), 'l', null))), \"hnp\"));",
    "True"
   ],
   [
    "Console.WriteLine(WordFromRoot(new BinNode<char>(new BinNode<char>(new BinNode<char>(null, 'p', null), 'n', null), 'h', new BinNode<char>(new BinNode<char>(null, 'u', null), 'e', new BinNode<char>(new BinNode<char>(null, 'p', new BinNode<char>(null, 'u', null)), 'l', null))), \"elp\"));",
    "False",
    "המסלול חייב להתחיל בשורש."
   ],
   [
    "Console.WriteLine(WordFromRoot(new BinNode<char>(new BinNode<char>(new BinNode<char>(null, 'p', null), 'n', null), 'h', new BinNode<char>(new BinNode<char>(null, 'u', null), 'e', new BinNode<char>(new BinNode<char>(null, 'p', new BinNode<char>(null, 'u', null)), 'l', null))), \"helpus\"));",
    "False",
    "המילה ארוכה מהמסלול."
   ],
   [
    "Console.WriteLine(WordFromRoot(new BinNode<char>(new BinNode<char>(new BinNode<char>(null, 'p', null), 'n', null), 'h', new BinNode<char>(new BinNode<char>(null, 'u', null), 'e', new BinNode<char>(new BinNode<char>(null, 'p', new BinNode<char>(null, 'u', null)), 'l', null))), \"h\"));",
    "True"
   ]
  ],
  "need": []
 },
 {
  "id": "b18-6",
  "stars": 2,
  "title": "2. עץ שקטן מעץ ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2018, שאלון 899381, שאלה 6, סעיף א</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2018/6/HEB/899381.pdf#page=10\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">TreeLessThanTree</code> שמקבלת שני עצים בינאריים, t1 ו-t2. ב-t2 יש לפחות צומת אחד. הפעולה מחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם <b>כל</b> ערך ב-t1 קטן מ<b>כל</b> הערכים ב-t2. אם t1 הוא <code class=\"ltr\" dir=\"ltr\">null</code>, מחזירים <code class=\"ltr\" dir=\"ltr\">true</code>. הפעולה <code class=\"ltr\" dir=\"ltr\">LessThanTree</code> כבר נתונה.",
  "given": "public static bool LessThanTree(BinNode<int> t, int x)   // האם x קטן מכל הערכים בעץ t\n{\n    if (t == null)\n        return true;\n    return x < t.GetValue() && LessThanTree(t.GetLeft(), x) && LessThanTree(t.GetRight(), x);\n}",
  "skeleton": "public static bool TreeLessThanTree(BinNode<int> t1, BinNode<int> t2)\n{\n    \n}\n",
  "step": "אם t1 ריק, <code class=\"ltr\" dir=\"ltr\">true</code>. אחרת שלושה תנאים יחד: הערך בשורש של t1 קטן מכל t2, וכך גם כל הצד השמאלי וכל הצד הימני.",
  "tests": [
   [
    "Console.WriteLine(TreeLessThanTree(new BinNode<int>(new BinNode<int>(1), 3, new BinNode<int>(2)), new BinNode<int>(new BinNode<int>(8), 5, new BinNode<int>(9))));",
    "True"
   ],
   [
    "Console.WriteLine(TreeLessThanTree(new BinNode<int>(new BinNode<int>(1), 3, new BinNode<int>(6)), new BinNode<int>(new BinNode<int>(8), 5, new BinNode<int>(9))));",
    "False",
    "6 לא קטן מ-5."
   ],
   [
    "Console.WriteLine(TreeLessThanTree(null, new BinNode<int>(4)));",
    "True",
    "כש-t1 ריק מחזירים true."
   ],
   [
    "Console.WriteLine(TreeLessThanTree(new BinNode<int>(4), new BinNode<int>(4)));",
    "False",
    "קטן ממש: 4 לא קטן מ-4."
   ]
  ],
  "need": []
 },
 {
  "id": "b20b-6",
  "stars": 3,
  "title": "3. עץ שאריות שוויוני ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2020 מועד מיוחד, שאלון 899381, שאלה 6</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2020/5/HEB/899381.pdf#page=9\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>בעץ של מספרים שאינם שליליים מחלקים כל מספר ב-3 ומסתכלים על השארית: 0, 1 או 2. העץ הוא עץ שאריות שוויוני אם יש בו <b>אותה כמות</b> מספרים מכל שארית.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">TreeEqual</code> שמקבלת עץ לא ריק ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם הוא עץ שאריות שוויוני.",
  "given": "",
  "skeleton": "public static bool TreeEqual(BinNode<int> tree)\n{\n    \n}\n",
  "step": "כתבו פעולת עזר שמקבלת עץ ושארית, ומחזירה כמה מספרים בעץ נותנים את השארית הזאת. קוראים לה שלוש פעמים ומשווים.",
  "tests": [
   [
    "Console.WriteLine(TreeEqual(new BinNode<int>(new BinNode<int>(new BinNode<int>(9), 7, new BinNode<int>(5)), 9, new BinNode<int>(null, 10, new BinNode<int>(11)))));",
    "True",
    "שני מספרים מכל שארית: 9 ו-9, 7 ו-10, 5 ו-11."
   ],
   [
    "Console.WriteLine(TreeEqual(new BinNode<int>(new BinNode<int>(7), 9, null)));",
    "False",
    "אין כאן מספר עם שארית 2."
   ],
   [
    "Console.WriteLine(TreeEqual(new BinNode<int>(new BinNode<int>(1), 0, new BinNode<int>(2))));",
    "True"
   ],
   [
    "Console.WriteLine(TreeEqual(new BinNode<int>(3)));",
    "False"
   ]
  ],
  "need": []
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
