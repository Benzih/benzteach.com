// made by units/engine.py from units/linked-list.py: change it there
"use strict";
const EX = [
 {
  "id": "b24-5a",
  "stars": 2,
  "title": "1. אורך תת-סדרה נגדית ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2024, שאלון 899271, שאלה 5, סעיף א</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2024/6/HEB/899271.pdf#page=8\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>תת-סדרה נגדית היא רצף שמתחיל במספר ומסתיים במספר הנגדי לו: <code class=\"ltr\" dir=\"ltr\">3</code> ואז <code class=\"ltr\" dir=\"ltr\">-3</code>, או <code class=\"ltr\" dir=\"ltr\">-4</code> ואז <code class=\"ltr\" dir=\"ltr\">4</code>. ברשימה lst כל המספרים שונים זה מזה, ואין בה 0.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Width</code> שמקבלת את lst ומספר num שנמצא בה, ומחזירה את <b>אורך</b> התת-סדרה הנגדית ש-num בקצה שלה, כולל שני הקצוות. אם המספר הנגדי לא נמצא, מחזירים <code class=\"ltr\" dir=\"ltr\">-1</code>.",
  "given": "",
  "skeleton": "public static int Width(Node<int> lst, int num)\n{\n    \n}\n",
  "step": "לא יודעים מי יופיע קודם, num או הנגדי שלו. סופרים מקומות: שומרים את המקום של הראשון מביניהם שפוגשים, וכשפוגשים את השני מחשבים את המרחק ומוסיפים 1.",
  "tests": [
   [
    "Console.WriteLine(Width(new Node<int>(-9, new Node<int>(-1, new Node<int>(1, new Node<int>(22, new Node<int>(10, new Node<int>(-2, new Node<int>(9, new Node<int>(-10, new Node<int>(4))))))))), 9));",
    "7",
    "הרצף מתחיל ב- <code class=\"ltr\" dir=\"ltr\">-9</code> ומסתיים ב-9. גם שני הקצוות נספרים."
   ],
   [
    "Console.WriteLine(Width(new Node<int>(-9, new Node<int>(-1, new Node<int>(1, new Node<int>(22, new Node<int>(10, new Node<int>(-2, new Node<int>(9, new Node<int>(-10, new Node<int>(4))))))))), -1));",
    "2"
   ],
   [
    "Console.WriteLine(Width(new Node<int>(-9, new Node<int>(-1, new Node<int>(1, new Node<int>(22, new Node<int>(10, new Node<int>(-2, new Node<int>(9, new Node<int>(-10, new Node<int>(4))))))))), 22));",
    "-1",
    "המספר <code class=\"ltr\" dir=\"ltr\">-22</code> לא נמצא, ולכן מחזירים <code class=\"ltr\" dir=\"ltr\">-1</code>."
   ],
   [
    "Console.WriteLine(Width(new Node<int>(3, new Node<int>(1, new Node<int>(-4, new Node<int>(5, new Node<int>(6, new Node<int>(4, new Node<int>(-3, new Node<int>(7)))))))), 3));",
    "7",
    "num יכול להיות גם בתחילת הרצף."
   ],
   [
    "Console.WriteLine(Width(new Node<int>(8), 8));",
    "-1"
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
  "id": "b24-5b",
  "stars": 3,
  "title": "2. התת-סדרה הנגדית הארוכה ביותר ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2024, שאלון 899271, שאלה 5, סעיף ב</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2024/6/HEB/899271.pdf#page=8\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Longest</code> שמקבלת את הרשימה lst ומחזירה את האורך של התת-סדרה הנגדית <b>הארוכה ביותר</b> שבה. אם אין אף אחת, מחזירים <code class=\"ltr\" dir=\"ltr\">-1</code>. הפעולה <code class=\"ltr\" dir=\"ltr\">Width</code> מסעיף א כבר נתונה.",
  "given": "public static int Width(Node<int> lst, int num)\n{\n    int place = 1, from = 0;\n    while (lst != null) {\n        int v = lst.GetValue();\n        if (v == num || v == -num) {\n            if (from > 0)\n                return place - from + 1;\n            from = place;\n        }\n        place++;\n        lst = lst.GetNext();\n    }\n    return -1;\n}",
  "skeleton": "public static int Longest(Node<int> lst)\n{\n    \n}\n",
  "step": "עוברים על הרשימה עם הפניה נוספת. לכל מספר שואלים את <code class=\"ltr\" dir=\"ltr\">Width</code> על הרשימה <b>מתחילתה</b>, ושומרים את הגדול ביותר. מתחילים מ- <code class=\"ltr\" dir=\"ltr\">-1</code>.",
  "tests": [
   [
    "Console.WriteLine(Longest(new Node<int>(-9, new Node<int>(-1, new Node<int>(1, new Node<int>(22, new Node<int>(10, new Node<int>(-2, new Node<int>(9, new Node<int>(-10, new Node<int>(4)))))))))));",
    "7"
   ],
   [
    "Console.WriteLine(Longest(new Node<int>(17, new Node<int>(3, new Node<int>(1, new Node<int>(-4, new Node<int>(5, new Node<int>(6, new Node<int>(4, new Node<int>(-3, new Node<int>(7, new Node<int>(23, new Node<int>(-99)))))))))))));",
    "7",
    "יש כאן שתיים: של 3 ושל 4. מחזירים את הארוכה."
   ],
   [
    "Console.WriteLine(Longest(new Node<int>(1, new Node<int>(2, new Node<int>(3)))));",
    "-1",
    "אין כאן אף תת-סדרה נגדית."
   ],
   [
    "Console.WriteLine(Longest(new Node<int>(5, new Node<int>(-5))));",
    "2"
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
  "id": "b22-4",
  "stars": 3,
  "title": "3. מספרים בתוך טווחים ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2022, שאלון 899381, שאלה 4</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2022/6/HEB/899381.pdf#page=6\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>כל חוליה ב-lst2 מחזיקה טווח, <code class=\"ltr\" dir=\"ltr\">Range</code>: מ-low עד high, כולל שניהם. שתי הרשימות <b>ממוינות בסדר עולה</b>, והטווחים לא חופפים.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsIncluded</code> שמחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם <b>כל</b> מספר ב-lst1 נמצא באחד הטווחים של lst2. חובה לעבוד בזמן ריצה של <code class=\"ltr\" dir=\"ltr\">O(n)</code>.",
  "given": "public class Range\n{\n    private int low, high;\n    public Range(int low, int high) { this.low = low; this.high = high; }\n    public int GetLow() { return low; }\n    public int GetHigh() { return high; }\n}",
  "skeleton": "public static bool IsIncluded(Node<int> lst1, Node<Range> lst2)\n{\n    \n}\n",
  "step": "מתקדמים בשתי הרשימות יחד. אם המספר גדול מ-high, עוברים לטווח הבא. אם הוא קטן מ-low, אף טווח לא יכיל אותו. אחרת הוא בפנים, ועוברים למספר הבא.",
  "tests": [
   [
    "Console.WriteLine(IsIncluded(new Node<int>(-9, new Node<int>(-8, new Node<int>(-7, new Node<int>(12, new Node<int>(14, new Node<int>(15)))))), new Node<Range>(new Range(-20, -10), new Node<Range>(new Range(-9, 0), new Node<Range>(new Range(2, 4), new Node<Range>(new Range(12, 12), new Node<Range>(new Range(14, 17), null)))))));",
    "True",
    "כמה מספרים יכולים להיות באותו טווח, ויכול להיות טווח בלי אף מספר."
   ],
   [
    "Console.WriteLine(IsIncluded(new Node<int>(1, new Node<int>(5, new Node<int>(8, new Node<int>(12)))), new Node<Range>(new Range(-20, -10), new Node<Range>(new Range(-9, 0), new Node<Range>(new Range(1, 6), new Node<Range>(new Range(9, 12), new Node<Range>(new Range(20, 100), null)))))));",
    "False",
    "8 לא נמצא באף טווח."
   ],
   [
    "Console.WriteLine(IsIncluded(new Node<int>(3, new Node<int>(50)), new Node<Range>(new Range(1, 4), new Node<Range>(new Range(6, 9), null))));",
    "False",
    "הטווחים נגמרו, ו-50 עוד לא נמצא."
   ],
   [
    "Console.WriteLine(IsIncluded(new Node<int>(7), new Node<Range>(new Range(7, 7), null)));",
    "True",
    "גם הקצוות שייכים לטווח."
   ]
  ],
  "need": []
 },
 {
  "id": "b21b-4",
  "stars": 2,
  "title": "4. שרשרת מאורגנת ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2021 מועד נבצרים, שאלון 899381, שאלה 4, סעיף א</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2021/5/HEB/899381.pdf#page=5\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>שרשרת מאורגנת היא רשימה עם מספר <b>זוגי</b> של חוליות, שבה <b>כל</b> מספר בחצי הראשון קטן מ<b>כל</b> מספר בחצי השני.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsArranged</code> שמקבלת רשימה לא ריקה ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם היא מאורגנת. הרשימה לא משתנה.",
  "given": "",
  "skeleton": "public static bool IsArranged(Node<int> lst)\n{\n    \n}\n",
  "step": "קודם סופרים את החוליות. אם המספר אי-זוגי, <code class=\"ltr\" dir=\"ltr\">false</code>. אחר כך מוצאים את הגדול ביותר בחצי הראשון ואת הקטן ביותר בחצי השני, ומשווים.",
  "tests": [
   [
    "Console.WriteLine(IsArranged(new Node<int>(3, new Node<int>(-4, new Node<int>(4, new Node<int>(7, new Node<int>(15, new Node<int>(9))))))));",
    "True"
   ],
   [
    "Console.WriteLine(IsArranged(new Node<int>(3, new Node<int>(4, new Node<int>(9)))));",
    "False",
    "מספר החוליות צריך להיות זוגי."
   ],
   [
    "Console.WriteLine(IsArranged(new Node<int>(1, new Node<int>(8, new Node<int>(9, new Node<int>(5))))));",
    "False",
    "8 בחצי הראשון גדול מ-5 שבחצי השני."
   ],
   [
    "Console.WriteLine(IsArranged(new Node<int>(2, new Node<int>(2))));",
    "False",
    "קטן ממש: 2 לא קטן מ-2."
   ],
   [
    "Node<int> r = new Node<int>(1, new Node<int>(2));\nIsArranged(r);\nConsole.WriteLine(r.GetValue() + \" \" + r.GetNext().GetValue());",
    "1 2",
    "הרשימה צריכה להישאר כמו שהייתה."
   ]
  ],
  "need": []
 },
 {
  "id": "b21b-5a",
  "stars": 2,
  "title": "5. תת-שרשרת תחילית ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2021 מועד נבצרים, שאלון 899381, שאלה 5, סעיף א</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2021/5/HEB/899381.pdf#page=6\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>lst1 היא תת-שרשרת תחילית של lst2 אם lst2 <b>מתחילה</b> בדיוק בערכים של lst1, באותו סדר. אחריהם יכולים לבוא עוד ערכים.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsPrefix</code> שמקבלת שתי רשימות לא ריקות ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם lst1 היא תת-שרשרת תחילית של lst2. הרשימות לא משתנות.",
  "given": "",
  "skeleton": "public static bool IsPrefix(Node<int> lst1, Node<int> lst2)\n{\n    \n}\n",
  "step": "מתקדמים בשתי הרשימות יחד, כל עוד lst1 לא נגמרה. אם lst2 נגמרה קודם, או שהערכים שונים, <code class=\"ltr\" dir=\"ltr\">false</code>.",
  "tests": [
   [
    "Console.WriteLine(IsPrefix(new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(7)))), new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(7, new Node<int>(2, new Node<int>(9))))))));",
    "True"
   ],
   [
    "Console.WriteLine(IsPrefix(new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(7)))), new Node<int>(9, new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(7, new Node<int>(8, new Node<int>(9)))))))));",
    "False",
    "הרצף קיים, אבל לא בהתחלה."
   ],
   [
    "Console.WriteLine(IsPrefix(new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(7)))), new Node<int>(3, new Node<int>(2, new Node<int>(4)))));",
    "False",
    "lst2 נגמרת לפני lst1."
   ],
   [
    "Console.WriteLine(IsPrefix(new Node<int>(5), new Node<int>(5)));",
    "True"
   ]
  ],
  "need": []
 },
 {
  "id": "b21b-5b",
  "stars": 3,
  "title": "6. תת-שרשרת ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2021 מועד נבצרים, שאלון 899381, שאלה 5, סעיף ב</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2021/5/HEB/899381.pdf#page=6\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>lst1 היא תת-שרשרת של lst2 אם כל הערכים שלה מופיעים ב-lst2 ברצף, <b>במקום כלשהו</b>.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsSubChain</code> שמקבלת שתי רשימות לא ריקות ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם lst1 היא תת-שרשרת של lst2. <b>חובה להשתמש בפעולה</b> <code class=\"ltr\" dir=\"ltr\">IsPrefix</code> מסעיף א, שכבר נתונה.",
  "given": "public static bool IsPrefix(Node<int> lst1, Node<int> lst2)\n{\n    while (lst1 != null) {\n        if (lst2 == null || lst1.GetValue() != lst2.GetValue())\n            return false;\n        lst1 = lst1.GetNext();\n        lst2 = lst2.GetNext();\n    }\n    return true;\n}",
  "skeleton": "public static bool IsSubChain(Node<int> lst1, Node<int> lst2)\n{\n    \n}\n",
  "step": "לכל חוליה ב-lst2 שואלים: האם lst1 היא תחילית של מה שמתחיל כאן?",
  "tests": [
   [
    "Console.WriteLine(IsSubChain(new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(7)))), new Node<int>(9, new Node<int>(3, new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(7, new Node<int>(8, new Node<int>(9))))))))));",
    "True",
    "ה-3 הראשון לא מתחיל את הרצף, אבל השני כן."
   ],
   [
    "Console.WriteLine(IsSubChain(new Node<int>(4, new Node<int>(7, new Node<int>(8, new Node<int>(9)))), new Node<int>(3, new Node<int>(2, new Node<int>(4, new Node<int>(9, new Node<int>(7, new Node<int>(8))))))));",
    "False",
    "הערכים קיימים, אבל לא ברצף ובסדר הזה."
   ],
   [
    "Console.WriteLine(IsSubChain(new Node<int>(8, new Node<int>(9)), new Node<int>(1, new Node<int>(8, new Node<int>(9)))));",
    "True",
    "הרצף יכול להיות בסוף."
   ]
  ],
  "need": [
   [
    "IsPrefix\\s*\\(",
    "חובה להשתמש בפעולה IsPrefix מסעיף א."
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
