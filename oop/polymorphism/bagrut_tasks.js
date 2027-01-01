// made by units/engine.py from units/polymorphism.py: change it there
"use strict";
const EX = [
 {
  "id": "b25-10a",
  "stars": 3,
  "title": "1. גן החיות ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2025, שאלון 899271, שאלה 10, סעיף א–ג</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2025/6/HEB/899271.pdf#page=16\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>המחלקה <code class=\"ltr\" dir=\"ltr\">Animal</code> נתונה, ואסור לשנות אותה. כתבו ארבע מחלקות לפי עקרונות תכנות מונחה עצמים, בלי לחזור על מה שכבר קיים:<br><br><code class=\"ltr\" dir=\"ltr\">Bird</code>: צבע, משקל והאם היא עפה. יש בה פעולה <code class=\"ltr\" dir=\"ltr\">Zoo</code> שמדפיסה <code class=\"ltr\" dir=\"ltr\">Hello</code>.<br><code class=\"ltr\" dir=\"ltr\">Parrot</code>: כמו ציפור, ובנוסף האם הוא מדבר.<br><code class=\"ltr\" dir=\"ltr\">Fish</code>: צבע, משקל וסוג המים (מחרוזת).<br><code class=\"ltr\" dir=\"ltr\">Snake</code>: צבע, משקל, אורך והאם הוא ארסי.<br><br>הבנאים מקבלים את הערכים בסדר הזה. הוסיפו <code class=\"ltr\" dir=\"ltr\">ToString</code> <b>רק היכן שצריך</b>, כך שהעצמים יודפסו כך:<br><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a bird! My color is white! And I weigh 4 kilos!</code><br><code class=\"ltr\" dir=\"ltr\">My color is blue! And I weigh 3 kilos!</code><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a parrot! My color is brown!</code><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a snake! I&#x27;m venomous, be careful! My color is gray! And I weigh 2 kilos!</code><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a snake! I&#x27;m not venomous! My color is black! And I weigh 3 kilos!</code>",
  "given": "public class Animal\n{\n    private string color;\n    private int weight;\n    public Animal(string color, int weight) { this.color = color; this.weight = weight; }\n    public string GetColor() { return color; }\n    public int GetWeight() { return weight; }\n    public override string ToString() { return \"My color is \" + color + \"! And I weigh \" + weight + \" kilos!\"; }\n}",
  "skeleton": "public class Bird\n{\n    \n}\n\npublic class Parrot\n{\n    \n}\n\npublic class Fish\n{\n    \n}\n\npublic class Snake\n{\n    \n}\n",
  "step": "מי יורש ממי? תוכי הוא ציפור. כל בנאי מעביר את הצבע והמשקל עם <code class=\"ltr\" dir=\"ltr\">base(...)</code>. ציפור ונחש מוסיפים טקסט לפני <code class=\"ltr\" dir=\"ltr\">base.ToString()</code>, והדג לא צריך <code class=\"ltr\" dir=\"ltr\">ToString</code> בכלל.",
  "tests": [
   [
    "Animal a = new Bird(\"white\", 4, false);\nConsole.WriteLine(a);",
    "I'm a bird! My color is white! And I weigh 4 kilos!"
   ],
   [
    "Animal a = new Fish(\"blue\", 3, \"sweet water\");\nConsole.WriteLine(a);",
    "My color is blue! And I weigh 3 kilos!",
    "הדג משתמש ב-ToString שירש."
   ],
   [
    "Animal a = new Parrot(\"brown\", 12, true, true);\nConsole.WriteLine(a);",
    "I'm a parrot! My color is brown!",
    "אצל התוכי המשקל לא מודפס."
   ],
   [
    "Animal a = new Snake(\"gray\", 2, 6, true);\nConsole.WriteLine(a);",
    "I'm a snake! I'm venomous, be careful! My color is gray! And I weigh 2 kilos!"
   ],
   [
    "Animal a = new Snake(\"black\", 3, 4, false);\nConsole.WriteLine(a);",
    "I'm a snake! I'm not venomous! My color is black! And I weigh 3 kilos!"
   ],
   [
    "Bird b = new Parrot(\"red\", 1, true, false);\nb.Zoo();",
    "Hello",
    "תוכי הוא ציפור, ולכן יש לו Zoo."
   ]
  ],
  "need": [
   [
    "^(?![\\s\\S]*(private|protected|public)\\s+string\\s+color)",
    "הצבע כבר נמצא ב-Animal. אין להגדיר אותו שוב."
   ],
   [
    "^(?![\\s\\S]*(private|protected|public)\\s+int\\s+weight)",
    "המשקל כבר נמצא ב-Animal. אין להגדיר אותו שוב."
   ]
  ]
 },
 {
  "id": "b25-10b",
  "stars": 2,
  "title": "2. שלום לכל הציפורים ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2025, שאלון 899271, שאלה 10, סעיף ג</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2025/6/HEB/899271.pdf#page=16\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>המחלקות נתונות, ואסור לשנות אותן. בפעולה <code class=\"ltr\" dir=\"ltr\">Hello</code> כתבו <code class=\"ltr\" dir=\"ltr\">arr[i].Zoo();</code> והיא לא עוברת קומפילציה.<br><br>תקנו אותה: היא מפעילה את <code class=\"ltr\" dir=\"ltr\">Zoo</code> על כל מי שיש לו <code class=\"ltr\" dir=\"ltr\">Zoo</code>. הפעולה צריכה לרוץ בלי שגיאות על <b>כל</b> מערך של <code class=\"ltr\" dir=\"ltr\">Animal</code>.",
  "given": "public class Animal\n{\n    private string color;\n    private int weight;\n    public Animal(string color, int weight) { this.color = color; this.weight = weight; }\n    public string GetColor() { return color; }\n    public int GetWeight() { return weight; }\n    public override string ToString() { return \"My color is \" + color + \"! And I weigh \" + weight + \" kilos!\"; }\n}\npublic class Bird : Animal\n{\n    private bool isFlying;\n    public Bird(string color, int weight, bool isFlying) : base(color, weight) { this.isFlying = isFlying; }\n    public void Zoo() { Console.WriteLine(\"Hello\"); }\n    public override string ToString() { return \"I'm a bird! \" + base.ToString(); }\n}\npublic class Parrot : Bird\n{\n    private bool isTalking;\n    public Parrot(string color, int weight, bool isFlying, bool isTalking) : base(color, weight, isFlying) { this.isTalking = isTalking; }\n    public override string ToString() { return \"I'm a parrot! My color is \" + GetColor() + \"!\"; }\n}\npublic class Fish : Animal\n{\n    private string waterType;\n    public Fish(string color, int weight, string waterType) : base(color, weight) { this.waterType = waterType; }\n}\npublic class Snake : Animal\n{\n    private int length;\n    private bool isVenomous;\n    public Snake(string color, int weight, int length, bool isVenomous) : base(color, weight) { this.length = length; this.isVenomous = isVenomous; }\n    public override string ToString()\n    {\n        string s = \"I'm a snake! I'm \";\n        if (isVenomous)\n            s += \"venomous, be careful! \";\n        else\n            s += \"not venomous! \";\n        return s + base.ToString();\n    }\n}",
  "skeleton": "public static void Hello(Animal[] arr)\n{\n    for (int i = 0; i < arr.Length; i++)\n        arr[i].Zoo();\n}\n",
  "step": "<code class=\"ltr\" dir=\"ltr\">Animal</code> לא מכירה את <code class=\"ltr\" dir=\"ltr\">Zoo</code>. בודקים עם <code class=\"ltr\" dir=\"ltr\">is Bird</code>, ורק אז ממירים. מה עם התוכי? הוא יורש מציפור, ולכן גם עליו <code class=\"ltr\" dir=\"ltr\">is Bird</code> מחזיר <code class=\"ltr\" dir=\"ltr\">true</code>.",
  "tests": [
   [
    "Animal[] a = { new Bird(\"white\", 4, false), new Fish(\"blue\", 3, \"sweet water\"), new Parrot(\"brown\", 12, true, true), new Snake(\"gray\", 2, 6, true) };\nHello(a);\nConsole.WriteLine(\"end\");",
    "Hello\nHello\nend",
    "פעם אחת לציפור ופעם אחת לתוכי."
   ],
   [
    "Animal[] a = { new Fish(\"blue\", 3, \"salt water\"), new Animal(\"red\", 9) };\nHello(a);\nConsole.WriteLine(\"end\");",
    "end",
    "אין כאן אף ציפור."
   ],
   [
    "Animal[] a = new Animal[3];\na[1] = new Parrot(\"green\", 2, true, false);\nHello(a);\nConsole.WriteLine(\"end\");",
    "Hello\nend",
    "יכולים להיות במערך מקומות ריקים."
   ]
  ],
  "need": []
 },
 {
  "id": "b26-10b",
  "stars": 2,
  "title": "3. תזמורת: מי מנגן עם מקלות ⭐⭐",
  "text": "<span class=\"muted\">בגרות 2026, שאלון 899271, שאלה 10, סעיף ב</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2026/6/HEB/899271.pdf#page=19\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>במחלקה <code class=\"ltr\" dir=\"ltr\">Orchestra</code> יש מערך של נגנים, <code class=\"ltr\" dir=\"ltr\">arrM</code>, ומספר הנגנים שבו, <code class=\"ltr\" dir=\"ltr\">count</code>. הנגנים ברצף מתחילת המערך, וייתכן שהוא לא מלא.<br><br>כתבו את הפעולה <code class=\"ltr\" dir=\"ltr\">WithSticks</code>: היא מחזירה כמה נגנים מנגנים בכלי הקשה שיש בו שימוש במקלות.",
  "given": "public class Instrum\n{\n    private string name, material;\n    public Instrum(string name, string material) { this.name = name; this.material = material; }\n    public string GetName() { return name; }\n}\npublic class Bow : Instrum      // כלי קשת\n{\n    private int bowLength;\n    public Bow(string name, string material, int bowLength) : base(name, material) { this.bowLength = bowLength; }\n}\npublic class Wind : Instrum     // כלי נשיפה\n{\n    private int numberOfValves;\n    public Wind(string name, string material, int numberOfValves) : base(name, material) { this.numberOfValves = numberOfValves; }\n}\npublic class Perc : Instrum     // כלי הקשה\n{\n    private bool hasSticks;\n    public Perc(string name, string material, bool hasSticks) : base(name, material) { this.hasSticks = hasSticks; }\n    public bool GetHasSticks() { return hasSticks; }\n}\npublic class Musician\n{\n    private string name;\n    private Instrum instrum;\n    public Musician(string name, Instrum instrum) { this.name = name; this.instrum = instrum; }\n    public string GetName() { return name; }\n    public Instrum GetInstrum() { return instrum; }\n}",
  "skeleton": "public class Orchestra\n{\n    private Musician[] arrM;\n    private int count;\n    public Orchestra(int max) { arrM = new Musician[max]; count = 0; }\n    public void Add(Musician m) { arrM[count] = m; count++; }\n    public int GetCount() { return count; }\n    public Musician GetMusician(int i) { return arrM[i]; }\n\n    public int WithSticks()\n    {\n        \n    }\n}\n",
  "step": "עוברים רק עד <code class=\"ltr\" dir=\"ltr\">count</code>. לכל נגן לוקחים את הכלי שלו, בודקים <code class=\"ltr\" dir=\"ltr\">is Perc</code>, ואז ממירים כדי לקרוא ל-<code class=\"ltr\" dir=\"ltr\">GetHasSticks()</code>.",
  "tests": [
   [
    "Orchestra o = new Orchestra(6);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\no.Add(new Musician(\"Noa\", new Perc(\"bongo\", \"wood\", false)));\no.Add(new Musician(\"Ron\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.WithSticks());",
    "2",
    "בונגו הוא כלי הקשה בלי מקלות."
   ],
   [
    "Orchestra o = new Orchestra(3);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.WithSticks());",
    "1"
   ],
   [
    "Orchestra o = new Orchestra(4);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Noa\", new Perc(\"bongo\", \"wood\", false)));\nConsole.WriteLine(o.WithSticks());",
    "0",
    "המערך לא מלא: עוברים רק עד count."
   ]
  ],
  "need": []
 },
 {
  "id": "b26-10c",
  "stars": 3,
  "title": "4. תזמורת: הוספת נגן למערך מסודר ⭐⭐⭐",
  "text": "<span class=\"muted\">בגרות 2026, שאלון 899271, שאלה 10, סעיף ג</span><br><a href=\"https://meyda.education.gov.il/sheeloney_bagrut/2026/6/HEB/899271.pdf#page=19\" target=\"_blank\" rel=\"noopener\">לשאלה המקורית</a><br>מערך נגנים הוא <b>מסודר</b> אם קודם מופיעים נגני כלי הקשת, אחריהם נגני כלי הנשיפה, ובסוף נגני כלי ההקשה.<br><br>כתבו את הפעולה <code class=\"ltr\" dir=\"ltr\">Insert</code> שמקבלת נגן חדש. אם אין מקום במערך, היא מחזירה <code class=\"ltr\" dir=\"ltr\">false</code>. אחרת היא מכניסה אותו כך שהמערך נשאר מסודר, ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code>. מותר לשנות את הסדר בין הנגנים, כל עוד המערך מסודר בסוף.<br><br>לפני הפעולה המערך מסודר, ויש בו לפחות נגן אחד מכל סוג.",
  "given": "public class Instrum\n{\n    private string name, material;\n    public Instrum(string name, string material) { this.name = name; this.material = material; }\n    public string GetName() { return name; }\n}\npublic class Bow : Instrum      // כלי קשת\n{\n    private int bowLength;\n    public Bow(string name, string material, int bowLength) : base(name, material) { this.bowLength = bowLength; }\n}\npublic class Wind : Instrum     // כלי נשיפה\n{\n    private int numberOfValves;\n    public Wind(string name, string material, int numberOfValves) : base(name, material) { this.numberOfValves = numberOfValves; }\n}\npublic class Perc : Instrum     // כלי הקשה\n{\n    private bool hasSticks;\n    public Perc(string name, string material, bool hasSticks) : base(name, material) { this.hasSticks = hasSticks; }\n    public bool GetHasSticks() { return hasSticks; }\n}\npublic class Musician\n{\n    private string name;\n    private Instrum instrum;\n    public Musician(string name, Instrum instrum) { this.name = name; this.instrum = instrum; }\n    public string GetName() { return name; }\n    public Instrum GetInstrum() { return instrum; }\n}",
  "skeleton": "public class Orchestra\n{\n    private Musician[] arrM;\n    private int count;\n    public Orchestra(int max) { arrM = new Musician[max]; count = 0; }\n    public void Add(Musician m) { arrM[count] = m; count++; }\n    public int GetCount() { return count; }\n    public Musician GetMusician(int i) { return arrM[i]; }\n\n    public bool Insert(Musician musician)\n    {\n        \n    }\n}\n",
  "step": "קודם בודקים אם יש מקום. אחר כך מוצאים את המקום: קשת בהתחלה, נשיפה אחרי כל כלי הקשת, הקשה בסוף. מזיזים ימינה מהסוף, שמים את הנגן ומגדילים את <code class=\"ltr\" dir=\"ltr\">count</code>.",
  "tests": [
   [
    "Orchestra o = new Orchestra(5);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.Insert(new Musician(\"Noa\", new Wind(\"trumpet\", \"brass\", 3))));\nstring s = \"\";\nfor (int i = 0; i < o.GetCount(); i++)\n{\n    Instrum t = o.GetMusician(i).GetInstrum();\n    if (t is Bow) s += \"B\";\n    if (t is Wind) s += \"W\";\n    if (t is Perc) s += \"P\";\n}\nConsole.WriteLine(s);",
    "True\nBWWP"
   ],
   [
    "Orchestra o = new Orchestra(5);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.Insert(new Musician(\"Noa\", new Bow(\"violin\", \"wood\", 70))));\nstring s = \"\";\nfor (int i = 0; i < o.GetCount(); i++)\n{\n    Instrum t = o.GetMusician(i).GetInstrum();\n    if (t is Bow) s += \"B\";\n    if (t is Wind) s += \"W\";\n    if (t is Perc) s += \"P\";\n}\nConsole.WriteLine(s);",
    "True\nBBWP"
   ],
   [
    "Orchestra o = new Orchestra(5);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.Insert(new Musician(\"Noa\", new Perc(\"bongo\", \"wood\", false))));\nstring s = \"\";\nfor (int i = 0; i < o.GetCount(); i++)\n{\n    Instrum t = o.GetMusician(i).GetInstrum();\n    if (t is Bow) s += \"B\";\n    if (t is Wind) s += \"W\";\n    if (t is Perc) s += \"P\";\n}\nConsole.WriteLine(s);",
    "True\nBWPP"
   ],
   [
    "Orchestra o = new Orchestra(3);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.Insert(new Musician(\"Noa\", new Bow(\"violin\", \"wood\", 70))));\nstring s = \"\";\nfor (int i = 0; i < o.GetCount(); i++)\n{\n    Instrum t = o.GetMusician(i).GetInstrum();\n    if (t is Bow) s += \"B\";\n    if (t is Wind) s += \"W\";\n    if (t is Perc) s += \"P\";\n}\nConsole.WriteLine(s);",
    "False\nBWP",
    "אין מקום: לא משנים כלום."
   ],
   [
    "Orchestra o = new Orchestra(6);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Adi\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\no.Add(new Musician(\"Ron\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.Insert(new Musician(\"Noa\", new Wind(\"trumpet\", \"brass\", 3))));\nint c = 0;\nfor (int i = 0; i < o.GetCount(); i++)\n    if (o.GetMusician(i).GetName() == \"Noa\") c++;\nConsole.WriteLine(c);\nc = 0;\nfor (int i = 0; i < o.GetCount(); i++)\n    if (o.GetMusician(i).GetName() != \"Noa\") c++;\nConsole.WriteLine(c);",
    "True\n1\n5",
    "אף נגן לא נעלם בדרך."
   ],
   [
    "Orchestra o = new Orchestra(6);\no.Add(new Musician(\"Dan\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Adi\", new Bow(\"violin\", \"wood\", 70)));\no.Add(new Musician(\"Gal\", new Wind(\"trumpet\", \"brass\", 3)));\no.Add(new Musician(\"Tal\", new Perc(\"drum\", \"wood\", true)));\no.Add(new Musician(\"Ron\", new Perc(\"drum\", \"wood\", true)));\nConsole.WriteLine(o.Insert(new Musician(\"Noa\", new Wind(\"trumpet\", \"brass\", 3))));\nstring s = \"\";\nfor (int i = 0; i < o.GetCount(); i++)\n{\n    Instrum t = o.GetMusician(i).GetInstrum();\n    if (t is Bow) s += \"B\";\n    if (t is Wind) s += \"W\";\n    if (t is Perc) s += \"P\";\n}\nConsole.WriteLine(s);",
    "True\nBBWWPP",
    "אחרי הוספה המערך מלא עד הסוף."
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
