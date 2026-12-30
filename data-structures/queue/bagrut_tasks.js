// made by units/engine.py from units/queue.py: change it there
"use strict";
const EX = [
 {
  "id": "b24-1a",
  "stars": 2,
  "title": "1. איבר קסם ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2024, שאלון 899271, שאלה 1, סעיף א</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2024/6/HEB/899271.pdf#page=2\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>איבר קסם בתור הוא איבר ששווה לסכום של שני השכנים שלו: זה שלפניו וזה שאחריו. הראשון והאחרון <b>אינם</b> איברי קסם.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsMagic</code> שמקבלת תור q ומספר m, מ-1 עד גודל התור, ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם האיבר במקום ה-m הוא איבר קסם. בסוף הפעולה התור צריך להיות כמו שהיה. אסור להשתמש במערך.",
  "given": "",
  "skeleton": "public static bool IsMagic(Queue<int> q, int m)\n{\n    \n}\n",
  "step": "מעבירים את כל האיברים לתור עזר וסופרים מקומות. בדרך שומרים את מה שבמקומות m פחות 1, m ו-m ועוד 1. מחזירים את האיברים ל-q ורק אז עונים.",
  "tests": [
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); q.Insert(9); q.Insert(3); q.Insert(6); q.Insert(3); \nConsole.WriteLine(IsMagic(q, 1));",
    "False",
    "הראשון בתור אף פעם אינו איבר קסם."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); q.Insert(9); q.Insert(3); q.Insert(6); q.Insert(3); \nConsole.WriteLine(IsMagic(q, 2));",
    "True",
    "5 ועוד 6 הם 11."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); q.Insert(9); q.Insert(3); q.Insert(6); q.Insert(3); \nConsole.WriteLine(IsMagic(q, 3));",
    "False"
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(0); q.Insert(4); q.Insert(4); \nConsole.WriteLine(IsMagic(q, 3));",
    "False",
    "האחרון בתור אף פעם אינו איבר קסם."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); \nIsMagic(q, 2);\nwhile (!q.IsEmpty()) Console.Write(q.Remove() + \" \");",
    "5 11 6",
    "אחרי הפעולה התור צריך להיות כמו שהיה."
   ]
  ],
  "need": [
   [
    "^(?![\\s\\S]*(\\[|\\bList\\b|\\bArray\\b))",
    "בשאלה הזאת אסור להשתמש במערך או ברשימה מוכנה."
   ]
  ]
 },
 {
  "id": "b24-1b",
  "stars": 3,
  "title": "2. קסם בכל n מקומות ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2024, שאלון 899271, שאלה 1, סעיף ב</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2024/6/HEB/899271.pdf#page=2\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">NMagic</code> שמקבלת תור q ומספר n, מ-1 עד גודל התור, ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם <b>כל</b> האיברים במקומות n, 2n, 3n וכן הלאה הם איברי קסם. אין צורך לשמור על התור, ואסור להשתמש במערך. הפעולה <code class=\"ltr\" dir=\"ltr\">IsMagic</code> מסעיף א כבר נתונה.",
  "given": "public static bool IsMagic(Queue<int> q, int m)\n{\n    Queue<int> t = new Queue<int>();\n    int place = 1, before = 0, me = 0, after = 0, size = 0;\n    while (!q.IsEmpty()) {\n        int v = q.Remove();\n        if (place == m - 1) before = v;\n        if (place == m) me = v;\n        if (place == m + 1) after = v;\n        t.Insert(v);\n        size++;\n        place++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return m > 1 && m < size && me == before + after;\n}",
  "skeleton": "public static bool NMagic(Queue<int> q, int n)\n{\n    \n}\n",
  "step": "צריך לדעת כמה איברים בתור. סופרים אותם עם תור עזר ומחזירים, ואז לולאה על המקומות: n, ובכל סיבוב מוסיפים n.",
  "tests": [
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); q.Insert(9); q.Insert(3); q.Insert(6); q.Insert(3); \nConsole.WriteLine(NMagic(q, 2));",
    "True",
    "המקומות הם 2, 4 ו-6."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); q.Insert(9); q.Insert(3); q.Insert(6); q.Insert(3); \nConsole.WriteLine(NMagic(q, 4));",
    "True",
    "רק מקום 4 הוא כפולה של 4."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); q.Insert(9); q.Insert(3); q.Insert(6); q.Insert(3); \nConsole.WriteLine(NMagic(q, 3));",
    "False"
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(11); q.Insert(6); q.Insert(9); q.Insert(3); q.Insert(6); q.Insert(3); \nConsole.WriteLine(NMagic(q, 7));",
    "False",
    "מקום 7 הוא האחרון, ולכן אינו איבר קסם."
   ]
  ],
  "need": [
   [
    "^(?![\\s\\S]*(\\[|\\bList\\b|\\bArray\\b))",
    "בשאלה הזאת אסור להשתמש במערך או ברשימה מוכנה."
   ]
  ]
 },
 {
  "id": "b23-4",
  "stars": 2,
  "title": "3. שני איברים שסכומם x ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2023, שאלון 899381, שאלה 4</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2023/6/HEB/899381.pdf#page=5\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">TwoSum</code> שמקבלת תור q, עם שני איברים לפחות, ומספר x. הפעולה מחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם יש בתור <b>שני איברים</b> שסכומם x. אין צורך לשמור על התור, ואסור להשתמש במערך או ברשימה. הפעולה <code class=\"ltr\" dir=\"ltr\">Size</code> כבר נתונה.",
  "given": "public static int Size(Queue<int> q)   // כמה איברים בתור, והתור לא משתנה\n{\n    Queue<int> t = new Queue<int>();\n    int c = 0;\n    while (!q.IsEmpty()) {\n        t.Insert(q.Remove());\n        c++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return c;\n}",
  "skeleton": "public static bool TwoSum(Queue<int> q, int x)\n{\n    \n}\n",
  "step": "מוציאים את הראשון, ומשווים אותו לכל מי שנשאר: מוציאים כל אחד, בודקים, ומחזירים לסוף. ככה עד שהתור מתרוקן.",
  "tests": [
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(4); q.Insert(1); q.Insert(4); q.Insert(3); q.Insert(15); q.Insert(9); \nConsole.WriteLine(TwoSum(q, 10));",
    "True",
    "1 ועוד 9 הם 10."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(1); q.Insert(2); \nConsole.WriteLine(TwoSum(q, 10));",
    "False",
    "יש רק 5 אחד. אי אפשר לחבר איבר עם עצמו."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(5); q.Insert(1); q.Insert(5); \nConsole.WriteLine(TwoSum(q, 10));",
    "True",
    "שני איברים שונים יכולים להיות עם אותו ערך."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(2); q.Insert(3); \nConsole.WriteLine(TwoSum(q, 6));",
    "False"
   ]
  ],
  "need": [
   [
    "^(?![\\s\\S]*(\\[|\\bList\\b|\\bArray\\b))",
    "בשאלה הזאת אסור להשתמש במערך או ברשימה מוכנה."
   ]
  ]
 },
 {
  "id": "b21a-7a",
  "stars": 2,
  "title": "4. תורים זהים ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2021, שאלון 899381, שאלה 7, סעיף א</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2021/6/HEB/899381.pdf#page=17\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsIdentical</code> שמקבלת שני תורים ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם יש בהם אותם ערכים, <b>באותו סדר</b>. בסוף הפעולה שני התורים צריכים להיות כמו שהיו. הפעולה <code class=\"ltr\" dir=\"ltr\">Size</code> כבר נתונה.",
  "given": "public static int Size(Queue<int> q)   // כמה איברים בתור, והתור לא משתנה\n{\n    Queue<int> t = new Queue<int>();\n    int c = 0;\n    while (!q.IsEmpty()) {\n        t.Insert(q.Remove());\n        c++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return c;\n}",
  "skeleton": "public static bool IsIdentical(Queue<int> q1, Queue<int> q2)\n{\n    \n}\n",
  "step": "אם הגדלים שונים, <code class=\"ltr\" dir=\"ltr\">false</code>. אחרת לולאה כגודל התור: מוציאים מכל תור איבר, משווים, ומחזירים כל אחד לסוף התור שלו. לא עוצרים באמצע, כדי שהתורים יחזרו למצבם.",
  "tests": [
   [
    "Queue<int> a = new Queue<int>();\na.Insert(6); a.Insert(2); a.Insert(8); a.Insert(9); \nQueue<int> b = new Queue<int>();\nb.Insert(6); b.Insert(2); b.Insert(8); b.Insert(9); \nConsole.WriteLine(IsIdentical(a, b));",
    "True"
   ],
   [
    "Queue<int> a = new Queue<int>();\na.Insert(6); a.Insert(2); a.Insert(8); \nQueue<int> b = new Queue<int>();\nb.Insert(6); b.Insert(8); b.Insert(2); \nConsole.WriteLine(IsIdentical(a, b));",
    "False",
    "אותם ערכים, אבל בסדר אחר."
   ],
   [
    "Queue<int> a = new Queue<int>();\na.Insert(6); a.Insert(2); \nQueue<int> b = new Queue<int>();\nb.Insert(6); b.Insert(2); b.Insert(8); \nConsole.WriteLine(IsIdentical(a, b));",
    "False",
    "הגדלים שונים."
   ],
   [
    "Queue<int> a = new Queue<int>();\na.Insert(7); a.Insert(2); a.Insert(8); \nQueue<int> q = new Queue<int>();\nq.Insert(6); q.Insert(2); q.Insert(8); \nIsIdentical(a, q);\nwhile (!q.IsEmpty()) Console.Write(q.Remove() + \" \");",
    "6 2 8",
    "גם כשהתשובה false, התורים צריכים להישאר כמו שהיו."
   ]
  ],
  "need": []
 },
 {
  "id": "b21a-7b",
  "stars": 3,
  "title": "5. זהים אחרי העברות ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2021, שאלון 899381, שאלה 7, סעיף ב</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2021/6/HEB/899381.pdf#page=17\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>העברה מההתחלה לסוף: מוציאים את הראשון בתור ומכניסים אותו בסוף.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsSimilar</code> שמקבלת שני תורים ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם הם זהים, או <b>נעשים זהים</b> אחרי העברה אחת או יותר ב-q1. <b>חובה להשתמש בפעולה</b> <code class=\"ltr\" dir=\"ltr\">IsIdentical</code> מסעיף א. היא ו-<code class=\"ltr\" dir=\"ltr\">Size</code> כבר נתונות.",
  "given": "public static int Size(Queue<int> q)   // כמה איברים בתור, והתור לא משתנה\n{\n    Queue<int> t = new Queue<int>();\n    int c = 0;\n    while (!q.IsEmpty()) {\n        t.Insert(q.Remove());\n        c++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return c;\n}\npublic static bool IsIdentical(Queue<int> q1, Queue<int> q2)\n{\n    if (Size(q1) != Size(q2))\n        return false;\n    bool same = true;\n    int n = Size(q1);\n    for (int i = 0; i < n; i++) {\n        int a = q1.Remove(), b = q2.Remove();\n        if (a != b) same = false;\n        q1.Insert(a);\n        q2.Insert(b);\n    }\n    return same;\n}",
  "skeleton": "public static bool IsSimilar(Queue<int> q1, Queue<int> q2)\n{\n    \n}\n",
  "step": "אחרי מספר העברות כגודל התור חוזרים להתחלה. לכן מספיקה לולאה כגודל התור: בודקים אם זהים, ואם לא, עושים העברה אחת.",
  "tests": [
   [
    "Queue<int> a = new Queue<int>();\na.Insert(4); a.Insert(6); a.Insert(5); a.Insert(7); \nQueue<int> b = new Queue<int>();\nb.Insert(5); b.Insert(7); b.Insert(4); b.Insert(6); \nConsole.WriteLine(IsSimilar(a, b));",
    "True",
    "אחרי שתי העברות התורים זהים."
   ],
   [
    "Queue<int> a = new Queue<int>();\na.Insert(1); a.Insert(2); a.Insert(3); \nQueue<int> b = new Queue<int>();\nb.Insert(1); b.Insert(2); b.Insert(3); \nConsole.WriteLine(IsSimilar(a, b));",
    "True",
    "תורים שכבר זהים."
   ],
   [
    "Queue<int> a = new Queue<int>();\na.Insert(1); a.Insert(2); a.Insert(3); \nQueue<int> b = new Queue<int>();\nb.Insert(3); b.Insert(2); b.Insert(1); \nConsole.WriteLine(IsSimilar(a, b));",
    "False",
    "היפוך הוא לא העברה מההתחלה לסוף."
   ],
   [
    "Queue<int> a = new Queue<int>();\na.Insert(1); a.Insert(2); \nQueue<int> b = new Queue<int>();\nb.Insert(1); b.Insert(2); b.Insert(1); \nConsole.WriteLine(IsSimilar(a, b));",
    "False"
   ]
  ],
  "need": [
   [
    "IsIdentical\\s*\\(",
    "חובה להשתמש בפעולה IsIdentical מסעיף א."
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
