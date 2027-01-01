// made by units/engine.py from units/bagrut-exam.py: change it there
"use strict";
const EX = [
 {
  "id": "b24-1a",
  "stars": 2,
  "title": "1. איבר קסם ⭐⭐",
  "text": "איבר קסם בתור הוא איבר ששווה לסכום של שני השכנים שלו: זה שלפניו וזה שאחריו. הראשון והאחרון <b>אינם</b> איברי קסם.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsMagic</code> שמקבלת תור q ומספר m, מ-1 עד גודל התור, ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם האיבר במקום ה-m הוא איבר קסם. בסוף הפעולה התור צריך להיות כמו שהיה. אסור להשתמש במערך.",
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
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">NMagic</code> שמקבלת תור q ומספר n, מ-1 עד גודל התור, ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם <b>כל</b> האיברים במקומות n, 2n, 3n וכן הלאה הם איברי קסם. אין צורך לשמור על התור, ואסור להשתמש במערך. הפעולה <code class=\"ltr\" dir=\"ltr\">IsMagic</code> מסעיף א כבר נתונה.",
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
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">TwoSum</code> שמקבלת תור q, עם שני איברים לפחות, ומספר x. הפעולה מחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם יש בתור <b>שני איברים</b> שסכומם x. אין צורך לשמור על התור, ואסור להשתמש במערך או ברשימה. הפעולה <code class=\"ltr\" dir=\"ltr\">Size</code> כבר נתונה.",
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
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsIdentical</code> שמקבלת שני תורים ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם יש בהם אותם ערכים, <b>באותו סדר</b>. בסוף הפעולה שני התורים צריכים להיות כמו שהיו. הפעולה <code class=\"ltr\" dir=\"ltr\">Size</code> כבר נתונה.",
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
  "text": "העברה מההתחלה לסוף: מוציאים את הראשון בתור ומכניסים אותו בסוף.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsSimilar</code> שמקבלת שני תורים ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם הם זהים, או <b>נעשים זהים</b> אחרי העברה אחת או יותר ב-q1. <b>חובה להשתמש בפעולה</b> <code class=\"ltr\" dir=\"ltr\">IsIdentical</code> מסעיף א. היא ו-<code class=\"ltr\" dir=\"ltr\">Size</code> כבר נתונות.",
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
 },
 {
  "id": "b24-5a",
  "stars": 2,
  "title": "6. אורך תת-סדרה נגדית ⭐⭐",
  "text": "תת-סדרה נגדית היא רצף שמתחיל במספר ומסתיים במספר הנגדי לו: <code class=\"ltr\" dir=\"ltr\">3</code> ואז <code class=\"ltr\" dir=\"ltr\">-3</code>, או <code class=\"ltr\" dir=\"ltr\">-4</code> ואז <code class=\"ltr\" dir=\"ltr\">4</code>. ברשימה lst כל המספרים שונים זה מזה, ואין בה 0.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Width</code> שמקבלת את lst ומספר num שנמצא בה, ומחזירה את <b>אורך</b> התת-סדרה הנגדית ש-num בקצה שלה, כולל שני הקצוות. אם המספר הנגדי לא נמצא, מחזירים <code class=\"ltr\" dir=\"ltr\">-1</code>.",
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
  "title": "7. התת-סדרה הנגדית הארוכה ביותר ⭐⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Longest</code> שמקבלת את הרשימה lst ומחזירה את האורך של התת-סדרה הנגדית <b>הארוכה ביותר</b> שבה. אם אין אף אחת, מחזירים <code class=\"ltr\" dir=\"ltr\">-1</code>. הפעולה <code class=\"ltr\" dir=\"ltr\">Width</code> מסעיף א כבר נתונה.",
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
  "title": "8. מספרים בתוך טווחים ⭐⭐⭐",
  "text": "כל חוליה ב-lst2 מחזיקה טווח, <code class=\"ltr\" dir=\"ltr\">Range</code>: מ-low עד high, כולל שניהם. שתי הרשימות <b>ממוינות בסדר עולה</b>, והטווחים לא חופפים.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsIncluded</code> שמחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם <b>כל</b> מספר ב-lst1 נמצא באחד הטווחים של lst2. חובה לעבוד בזמן ריצה של <code class=\"ltr\" dir=\"ltr\">O(n)</code>.",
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
  "title": "9. שרשרת מאורגנת ⭐⭐",
  "text": "שרשרת מאורגנת היא רשימה עם מספר <b>זוגי</b> של חוליות, שבה <b>כל</b> מספר בחצי הראשון קטן מ<b>כל</b> מספר בחצי השני.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsArranged</code> שמקבלת רשימה לא ריקה ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם היא מאורגנת. הרשימה לא משתנה.",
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
  "title": "10. תת-שרשרת תחילית ⭐⭐",
  "text": "lst1 היא תת-שרשרת תחילית של lst2 אם lst2 <b>מתחילה</b> בדיוק בערכים של lst1, באותו סדר. אחריהם יכולים לבוא עוד ערכים.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsPrefix</code> שמקבלת שתי רשימות לא ריקות ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם lst1 היא תת-שרשרת תחילית של lst2. הרשימות לא משתנות.",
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
  "title": "11. תת-שרשרת ⭐⭐⭐",
  "text": "lst1 היא תת-שרשרת של lst2 אם כל הערכים שלה מופיעים ב-lst2 ברצף, <b>במקום כלשהו</b>.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">IsSubChain</code> שמקבלת שתי רשימות לא ריקות ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם lst1 היא תת-שרשרת של lst2. <b>חובה להשתמש בפעולה</b> <code class=\"ltr\" dir=\"ltr\">IsPrefix</code> מסעיף א, שכבר נתונה.",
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
 },
 {
  "id": "b22-7",
  "stars": 3,
  "title": "12. מילה מהשורש ⭐⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">WordFromRoot</code> שמקבלת עץ של תווים, לא ריק, ומחרוזת str עם תו אחד לפחות. הפעולה מחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם יש מסלול ש<b>מתחיל בשורש</b> ויורד בעץ, והתווים שלו ברצף הם בדיוק str. המסלול לא חייב להסתיים בעלה. הפעולה <code class=\"ltr\" dir=\"ltr\">EraseFirst</code> כבר נתונה.",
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
  "title": "13. עץ שקטן מעץ ⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">TreeLessThanTree</code> שמקבלת שני עצים בינאריים, t1 ו-t2. ב-t2 יש לפחות צומת אחד. הפעולה מחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם <b>כל</b> ערך ב-t1 קטן מ<b>כל</b> הערכים ב-t2. אם t1 הוא <code class=\"ltr\" dir=\"ltr\">null</code>, מחזירים <code class=\"ltr\" dir=\"ltr\">true</code>. הפעולה <code class=\"ltr\" dir=\"ltr\">LessThanTree</code> כבר נתונה.",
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
  "title": "14. עץ שאריות שוויוני ⭐⭐⭐",
  "text": "בעץ של מספרים שאינם שליליים מחלקים כל מספר ב-3 ומסתכלים על השארית: 0, 1 או 2. העץ הוא עץ שאריות שוויוני אם יש בו <b>אותה כמות</b> מספרים מכל שארית.<br><br>כתבו פעולה <code class=\"ltr\" dir=\"ltr\">TreeEqual</code> שמקבלת עץ לא ריק ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם הוא עץ שאריות שוויוני.",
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
 },
 {
  "id": "b25-10a",
  "stars": 3,
  "title": "15. גן החיות ⭐⭐⭐",
  "text": "המחלקה <code class=\"ltr\" dir=\"ltr\">Animal</code> נתונה, ואסור לשנות אותה. כתבו ארבע מחלקות לפי עקרונות תכנות מונחה עצמים, בלי לחזור על מה שכבר קיים:<br><br><code class=\"ltr\" dir=\"ltr\">Bird</code>: צבע, משקל והאם היא עפה. יש בה פעולה <code class=\"ltr\" dir=\"ltr\">Zoo</code> שמדפיסה <code class=\"ltr\" dir=\"ltr\">Hello</code>.<br><code class=\"ltr\" dir=\"ltr\">Parrot</code>: כמו ציפור, ובנוסף האם הוא מדבר.<br><code class=\"ltr\" dir=\"ltr\">Fish</code>: צבע, משקל וסוג המים (מחרוזת).<br><code class=\"ltr\" dir=\"ltr\">Snake</code>: צבע, משקל, אורך והאם הוא ארסי.<br><br>הבנאים מקבלים את הערכים בסדר הזה. הוסיפו <code class=\"ltr\" dir=\"ltr\">ToString</code> <b>רק היכן שצריך</b>, כך שהעצמים יודפסו כך:<br><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a bird! My color is white! And I weigh 4 kilos!</code><br><code class=\"ltr\" dir=\"ltr\">My color is blue! And I weigh 3 kilos!</code><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a parrot! My color is brown!</code><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a snake! I&#x27;m venomous, be careful! My color is gray! And I weigh 2 kilos!</code><br><code class=\"ltr\" dir=\"ltr\">I&#x27;m a snake! I&#x27;m not venomous! My color is black! And I weigh 3 kilos!</code>",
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
  "title": "16. שלום לכל הציפורים ⭐⭐",
  "text": "המחלקות נתונות, ואסור לשנות אותן. בפעולה <code class=\"ltr\" dir=\"ltr\">Hello</code> כתבו <code class=\"ltr\" dir=\"ltr\">arr[i].Zoo();</code> והיא לא עוברת קומפילציה.<br><br>תקנו אותה: היא מפעילה את <code class=\"ltr\" dir=\"ltr\">Zoo</code> על כל מי שיש לו <code class=\"ltr\" dir=\"ltr\">Zoo</code>. הפעולה צריכה לרוץ בלי שגיאות על <b>כל</b> מערך של <code class=\"ltr\" dir=\"ltr\">Animal</code>.",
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
  "title": "17. תזמורת: מי מנגן עם מקלות ⭐⭐",
  "text": "במחלקה <code class=\"ltr\" dir=\"ltr\">Orchestra</code> יש מערך של נגנים, <code class=\"ltr\" dir=\"ltr\">arrM</code>, ומספר הנגנים שבו, <code class=\"ltr\" dir=\"ltr\">count</code>. הנגנים ברצף מתחילת המערך, וייתכן שהוא לא מלא.<br><br>כתבו את הפעולה <code class=\"ltr\" dir=\"ltr\">WithSticks</code>: היא מחזירה כמה נגנים מנגנים בכלי הקשה שיש בו שימוש במקלות.",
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
  "title": "18. תזמורת: הוספת נגן למערך מסודר ⭐⭐⭐",
  "text": "מערך נגנים הוא <b>מסודר</b> אם קודם מופיעים נגני כלי הקשת, אחריהם נגני כלי הנשיפה, ובסוף נגני כלי ההקשה.<br><br>כתבו את הפעולה <code class=\"ltr\" dir=\"ltr\">Insert</code> שמקבלת נגן חדש. אם אין מקום במערך, היא מחזירה <code class=\"ltr\" dir=\"ltr\">false</code>. אחרת היא מכניסה אותו כך שהמערך נשאר מסודר, ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code>. מותר לשנות את הסדר בין הנגנים, כל עוד המערך מסודר בסוף.<br><br>לפני הפעולה המערך מסודר, ויש בו לפחות נגן אחד מכל סוג.",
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
 },
 {
  "id": "b26-11a",
  "stars": 3,
  "title": "19. הבנאים החסרים ⭐⭐⭐",
  "text": "השלימו את ארבעת הבנאים ואת <code class=\"ltr\" dir=\"ltr\">ToString</code> של <code class=\"ltr\" dir=\"ltr\">Son</code>, כך שהקוד הזה ידפיס בדיוק את מה שכתוב לידו. אסור להוסיף פעולות.<br><br><code class=\"ltr\" dir=\"ltr\">Father x1 = new Father();</code> ← <code class=\"ltr\" dir=\"ltr\">st=1, num=9</code><br><code class=\"ltr\" dir=\"ltr\">Father x2 = new Father(3);</code> ← <code class=\"ltr\" dir=\"ltr\">st=1, num=3</code><br><code class=\"ltr\" dir=\"ltr\">Father x3 = new Son(5, &#x27;A&#x27;);</code> ← <code class=\"ltr\" dir=\"ltr\">st=2, num=5, ch=A</code><br><code class=\"ltr\" dir=\"ltr\">Father x4 = new Son(7);</code> ← <code class=\"ltr\" dir=\"ltr\">st=2, num=7, ch=Z</code><br><br>כל עצם מודפס מיד אחרי שנוצר.",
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
const QS = [{"id": "b24-1a", "part": 1, "topic": "queue", "where": "בגרות 2024, שאלון 899271, שאלה 1", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2024/6/HEB/899271.pdf#page=2", "tasks": ["b24-1a", "b24-1b"]}, {"id": "b23-4", "part": 1, "topic": "queue", "where": "בגרות 2023, שאלון 899381, שאלה 4", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2023/6/HEB/899381.pdf#page=5", "tasks": ["b23-4"]}, {"id": "b21a-7a", "part": 1, "topic": "queue", "where": "בגרות 2021, שאלון 899381, שאלה 7", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2021/6/HEB/899381.pdf#page=17", "tasks": ["b21a-7a", "b21a-7b"]}, {"id": "b24-5a", "part": 1, "topic": "linked-list", "where": "בגרות 2024, שאלון 899271, שאלה 5", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2024/6/HEB/899271.pdf#page=8", "tasks": ["b24-5a", "b24-5b"]}, {"id": "b22-4", "part": 1, "topic": "linked-list", "where": "בגרות 2022, שאלון 899381, שאלה 4", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2022/6/HEB/899381.pdf#page=6", "tasks": ["b22-4"]}, {"id": "b21b-4", "part": 1, "topic": "linked-list", "where": "בגרות 2021 מועד נבצרים, שאלון 899381, שאלה 4", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2021/5/HEB/899381.pdf#page=5", "tasks": ["b21b-4"]}, {"id": "b21b-5a", "part": 1, "topic": "linked-list", "where": "בגרות 2021 מועד נבצרים, שאלון 899381, שאלה 5", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2021/5/HEB/899381.pdf#page=6", "tasks": ["b21b-5a", "b21b-5b"]}, {"id": "b22-7", "part": 1, "topic": "binary-tree", "where": "בגרות 2022, שאלון 899381, שאלה 7", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2022/6/HEB/899381.pdf#page=14", "tasks": ["b22-7"]}, {"id": "b18-6", "part": 1, "topic": "binary-tree", "where": "בגרות 2018, שאלון 899381, שאלה 6", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2018/6/HEB/899381.pdf#page=10", "tasks": ["b18-6"]}, {"id": "b20b-6", "part": 1, "topic": "binary-tree", "where": "בגרות 2020 מועד מיוחד, שאלון 899381, שאלה 6", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2020/5/HEB/899381.pdf#page=9", "tasks": ["b20b-6"]}, {"id": "b25-10a", "part": 2, "topic": "polymorphism", "where": "בגרות 2025, שאלון 899271, שאלה 10", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2025/6/HEB/899271.pdf#page=16", "tasks": ["b25-10a", "b25-10b"]}, {"id": "b26-10b", "part": 2, "topic": "polymorphism", "where": "בגרות 2026, שאלון 899271, שאלה 10", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2026/6/HEB/899271.pdf#page=19", "tasks": ["b26-10b", "b26-10c"]}, {"id": "b26-11a", "part": 2, "topic": "inheritance", "where": "בגרות 2026, שאלון 899271, שאלה 11", "url": "https://meyda.education.gov.il/sheeloney_bagrut/2026/6/HEB/899271.pdf#page=22", "tasks": ["b26-11a"]}];
const MORE = {
 "b24-1a": {
  "title": "איבר קסם",
  "shown": "",
  "answer": "public static bool IsMagic(Queue<int> q, int m)\n{\n    Queue<int> t = new Queue<int>();\n    int place = 1, before = 0, me = 0, after = 0, size = 0;\n    while (!q.IsEmpty()) {\n        int v = q.Remove();\n        if (place == m - 1) before = v;\n        if (place == m) me = v;\n        if (place == m + 1) after = v;\n        t.Insert(v);\n        size++;\n        place++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return m > 1 && m < size && me == before + after;\n}"
 },
 "b24-1b": {
  "title": "קסם בכל n מקומות",
  "shown": "// כאן נמצא הפתרון של סעיף קודם בשאלה הזאת. הוא יופיע אחרי שמסיימים את הבחינה.\n// מותר להשתמש בו.",
  "answer": "public static bool NMagic(Queue<int> q, int n)\n{\n    Queue<int> t = new Queue<int>();\n    int c = 0;\n    while (!q.IsEmpty())\n    {\n        t.Insert(q.Remove());\n        c++;\n    }\n    for (int i = n; i <= c; i += n) if (!IsMagic(t, i)) return false;\n    return true;\n}"
 },
 "b23-4": {
  "title": "שני איברים שסכומם x",
  "shown": "public static int Size(Queue<int> q)   // כמה איברים בתור, והתור לא משתנה\n{\n    Queue<int> t = new Queue<int>();\n    int c = 0;\n    while (!q.IsEmpty()) {\n        t.Insert(q.Remove());\n        c++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return c;\n}",
  "answer": "public static bool TwoSum(Queue<int> q, int x)\n{\n    while (!q.IsEmpty())\n    {\n        int a = q.Remove();\n        int n = Size(q);\n        for (int i = 0; i < n; i++)\n        {\n            int b = q.Remove();\n            if (a + b == x) return true;\n            q.Insert(b);\n        }\n    }\n    return false;\n}"
 },
 "b21a-7a": {
  "title": "תורים זהים",
  "shown": "public static int Size(Queue<int> q)   // כמה איברים בתור, והתור לא משתנה\n{\n    Queue<int> t = new Queue<int>();\n    int c = 0;\n    while (!q.IsEmpty()) {\n        t.Insert(q.Remove());\n        c++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return c;\n}",
  "answer": "public static bool IsIdentical(Queue<int> q1, Queue<int> q2)\n{\n    if (Size(q1) != Size(q2))\n        return false;\n    bool same = true;\n    int n = Size(q1);\n    for (int i = 0; i < n; i++) {\n        int a = q1.Remove(), b = q2.Remove();\n        if (a != b) same = false;\n        q1.Insert(a);\n        q2.Insert(b);\n    }\n    return same;\n}"
 },
 "b21a-7b": {
  "title": "זהים אחרי העברות",
  "shown": "public static int Size(Queue<int> q)   // כמה איברים בתור, והתור לא משתנה\n{\n    Queue<int> t = new Queue<int>();\n    int c = 0;\n    while (!q.IsEmpty()) {\n        t.Insert(q.Remove());\n        c++;\n    }\n    while (!t.IsEmpty())\n        q.Insert(t.Remove());\n    return c;\n}\n// כאן נמצא הפתרון של סעיף קודם בשאלה הזאת. הוא יופיע אחרי שמסיימים את הבחינה.\n// מותר להשתמש בו.",
  "answer": "public static bool IsSimilar(Queue<int> q1, Queue<int> q2)\n{\n    if (IsIdentical(q1, q2)) return true;\n    int n = Size(q1);\n    for (int i = 0; i < n; i++)\n    {\n        q1.Insert(q1.Remove());\n        if (IsIdentical(q1, q2)) return true;\n    }\n    return false;\n}"
 },
 "b24-5a": {
  "title": "אורך תת-סדרה נגדית",
  "shown": "",
  "answer": "public static int Width(Node<int> lst, int num)\n{\n    int place = 1, from = 0;\n    while (lst != null) {\n        int v = lst.GetValue();\n        if (v == num || v == -num) {\n            if (from > 0)\n                return place - from + 1;\n            from = place;\n        }\n        place++;\n        lst = lst.GetNext();\n    }\n    return -1;\n}"
 },
 "b24-5b": {
  "title": "התת-סדרה הנגדית הארוכה ביותר",
  "shown": "// כאן נמצא הפתרון של סעיף קודם בשאלה הזאת. הוא יופיע אחרי שמסיימים את הבחינה.\n// מותר להשתמש בו.",
  "answer": "public static int Longest(Node<int> lst)\n{\n    int best = -1;\n    Node<int> p = lst;\n    while (p != null)\n    {\n        int w = Width(lst, p.GetValue());\n        if (w > best) best = w;\n        p = p.GetNext();\n    }\n    return best;\n}"
 },
 "b22-4": {
  "title": "מספרים בתוך טווחים",
  "shown": "public class Range\n{\n    private int low, high;\n    public Range(int low, int high) { this.low = low; this.high = high; }\n    public int GetLow() { return low; }\n    public int GetHigh() { return high; }\n}",
  "answer": "public static bool IsIncluded(Node<int> lst1, Node<Range> lst2)\n{\n    while (lst1 != null)\n    {\n        int x = lst1.GetValue();\n        while (lst2 != null && lst2.GetValue().GetHigh() < x) lst2 = lst2.GetNext();\n        if (lst2 == null || lst2.GetValue().GetLow() > x) return false;\n        lst1 = lst1.GetNext();\n    }\n    return true;\n}"
 },
 "b21b-4": {
  "title": "שרשרת מאורגנת",
  "shown": "",
  "answer": "public static bool IsArranged(Node<int> lst)\n{\n    int n = 0;\n    Node<int> p = lst;\n    while (p != null)\n    {\n        n++;\n        p = p.GetNext();\n    }\n    if (n % 2 != 0) return false;\n    int max = lst.GetValue();\n    p = lst;\n    for (int i = 0; i < n / 2; i++)\n    {\n        if (p.GetValue() > max) max = p.GetValue();\n        p = p.GetNext();\n    }\n    while (p != null)\n    {\n        if (p.GetValue() <= max) return false;\n        p = p.GetNext();\n    }\n    return true;\n}"
 },
 "b21b-5a": {
  "title": "תת-שרשרת תחילית",
  "shown": "",
  "answer": "public static bool IsPrefix(Node<int> lst1, Node<int> lst2)\n{\n    while (lst1 != null) {\n        if (lst2 == null || lst1.GetValue() != lst2.GetValue())\n            return false;\n        lst1 = lst1.GetNext();\n        lst2 = lst2.GetNext();\n    }\n    return true;\n}"
 },
 "b21b-5b": {
  "title": "תת-שרשרת",
  "shown": "// כאן נמצא הפתרון של סעיף קודם בשאלה הזאת. הוא יופיע אחרי שמסיימים את הבחינה.\n// מותר להשתמש בו.",
  "answer": "public static bool IsSubChain(Node<int> lst1, Node<int> lst2)\n{\n    while (lst2 != null)\n    {\n        if (IsPrefix(lst1, lst2)) return true;\n        lst2 = lst2.GetNext();\n    }\n    return false;\n}"
 },
 "b22-7": {
  "title": "מילה מהשורש",
  "shown": "public static string EraseFirst(string str)   // המחרוזת בלי התו הראשון\n{\n    string s = \"\";\n    for (int i = 1; i < str.Length; i++)\n        s += str[i];\n    return s;\n}",
  "answer": "public static bool WordFromRoot(BinNode<char> tree, string str)\n{\n    if (tree == null || tree.GetValue() != str[0]) return false;\n    if (str.Length == 1) return true;\n    string s = EraseFirst(str);\n    return WordFromRoot(tree.GetLeft(), s) || WordFromRoot(tree.GetRight(), s);\n}"
 },
 "b18-6": {
  "title": "עץ שקטן מעץ",
  "shown": "public static bool LessThanTree(BinNode<int> t, int x)   // האם x קטן מכל הערכים בעץ t\n{\n    if (t == null)\n        return true;\n    return x < t.GetValue() && LessThanTree(t.GetLeft(), x) && LessThanTree(t.GetRight(), x);\n}",
  "answer": "public static bool TreeLessThanTree(BinNode<int> t1, BinNode<int> t2)\n{\n    if (t1 == null) return true;\n    return LessThanTree(t2, t1.GetValue()) && TreeLessThanTree(t1.GetLeft(), t2) && TreeLessThanTree(t1.GetRight(), t2);\n}"
 },
 "b20b-6": {
  "title": "עץ שאריות שוויוני",
  "shown": "",
  "answer": "public static int CountRem(BinNode<int> t, int r) { if (t == null) return 0; int me = 0; if (t.GetValue() % 3 == r) me = 1; return me + CountRem(t.GetLeft(), r) + CountRem(t.GetRight(), r); }\npublic static bool TreeEqual(BinNode<int> tree) { int a = CountRem(tree, 0), b = CountRem(tree, 1), c = CountRem(tree, 2); return a == b && b == c; }"
 },
 "b25-10a": {
  "title": "גן החיות",
  "shown": "public class Animal\n{\n    private string color;\n    private int weight;\n    public Animal(string color, int weight) { this.color = color; this.weight = weight; }\n    public string GetColor() { return color; }\n    public int GetWeight() { return weight; }\n    public override string ToString() { return \"My color is \" + color + \"! And I weigh \" + weight + \" kilos!\"; }\n}",
  "answer": "public class Bird : Animal\n{\n    private bool isFlying;\n    public Bird(string color, int weight, bool isFlying) : base(color, weight) { this.isFlying = isFlying; }\n    public void Zoo() { Console.WriteLine(\"Hello\"); }\n    public override string ToString() { return \"I'm a bird! \" + base.ToString(); }\n}\npublic class Parrot : Bird\n{\n    private bool isTalking;\n    public Parrot(string color, int weight, bool isFlying, bool isTalking) : base(color, weight, isFlying) { this.isTalking = isTalking; }\n    public override string ToString() { return \"I'm a parrot! My color is \" + GetColor() + \"!\"; }\n}\npublic class Fish : Animal\n{\n    private string waterType;\n    public Fish(string color, int weight, string waterType) : base(color, weight) { this.waterType = waterType; }\n}\npublic class Snake : Animal\n{\n    private int length;\n    private bool isVenomous;\n    public Snake(string color, int weight, int length, bool isVenomous) : base(color, weight) { this.length = length; this.isVenomous = isVenomous; }\n    public override string ToString()\n    {\n        string s = \"I'm a snake! I'm \";\n        if (isVenomous)\n            s += \"venomous, be careful! \";\n        else\n            s += \"not venomous! \";\n        return s + base.ToString();\n    }\n}\n"
 },
 "b25-10b": {
  "title": "שלום לכל הציפורים",
  "shown": "public class Animal\n{\n    private string color;\n    private int weight;\n    public Animal(string color, int weight) { this.color = color; this.weight = weight; }\n    public string GetColor() { return color; }\n    public int GetWeight() { return weight; }\n    public override string ToString() { return \"My color is \" + color + \"! And I weigh \" + weight + \" kilos!\"; }\n}\n// כאן נמצא הפתרון של סעיף קודם בשאלה הזאת. הוא יופיע אחרי שמסיימים את הבחינה.\n// מותר להשתמש בו.",
  "answer": "public static void Hello(Animal[] arr)\n{\n    for (int i = 0; i < arr.Length; i++)\n        if (arr[i] is Bird)\n            ((Bird)arr[i]).Zoo();\n}\n"
 },
 "b26-10b": {
  "title": "תזמורת: מי מנגן עם מקלות",
  "shown": "public class Instrum\n{\n    private string name, material;\n    public Instrum(string name, string material) { this.name = name; this.material = material; }\n    public string GetName() { return name; }\n}\npublic class Bow : Instrum      // כלי קשת\n{\n    private int bowLength;\n    public Bow(string name, string material, int bowLength) : base(name, material) { this.bowLength = bowLength; }\n}\npublic class Wind : Instrum     // כלי נשיפה\n{\n    private int numberOfValves;\n    public Wind(string name, string material, int numberOfValves) : base(name, material) { this.numberOfValves = numberOfValves; }\n}\npublic class Perc : Instrum     // כלי הקשה\n{\n    private bool hasSticks;\n    public Perc(string name, string material, bool hasSticks) : base(name, material) { this.hasSticks = hasSticks; }\n    public bool GetHasSticks() { return hasSticks; }\n}\npublic class Musician\n{\n    private string name;\n    private Instrum instrum;\n    public Musician(string name, Instrum instrum) { this.name = name; this.instrum = instrum; }\n    public string GetName() { return name; }\n    public Instrum GetInstrum() { return instrum; }\n}",
  "answer": "public class Orchestra\n{\n    private Musician[] arrM;\n    private int count;\n    public Orchestra(int max) { arrM = new Musician[max]; count = 0; }\n    public void Add(Musician m) { arrM[count] = m; count++; }\n    public int GetCount() { return count; }\n    public Musician GetMusician(int i) { return arrM[i]; }\n\n    public int WithSticks()\n    {\n        int c = 0;\n        for (int i = 0; i < count; i++)\n            if (arrM[i].GetInstrum() is Perc && ((Perc)arrM[i].GetInstrum()).GetHasSticks())\n                c++;\n        return c;\n    }\n}\n"
 },
 "b26-10c": {
  "title": "תזמורת: הוספת נגן למערך מסודר",
  "shown": "public class Instrum\n{\n    private string name, material;\n    public Instrum(string name, string material) { this.name = name; this.material = material; }\n    public string GetName() { return name; }\n}\npublic class Bow : Instrum      // כלי קשת\n{\n    private int bowLength;\n    public Bow(string name, string material, int bowLength) : base(name, material) { this.bowLength = bowLength; }\n}\npublic class Wind : Instrum     // כלי נשיפה\n{\n    private int numberOfValves;\n    public Wind(string name, string material, int numberOfValves) : base(name, material) { this.numberOfValves = numberOfValves; }\n}\npublic class Perc : Instrum     // כלי הקשה\n{\n    private bool hasSticks;\n    public Perc(string name, string material, bool hasSticks) : base(name, material) { this.hasSticks = hasSticks; }\n    public bool GetHasSticks() { return hasSticks; }\n}\npublic class Musician\n{\n    private string name;\n    private Instrum instrum;\n    public Musician(string name, Instrum instrum) { this.name = name; this.instrum = instrum; }\n    public string GetName() { return name; }\n    public Instrum GetInstrum() { return instrum; }\n}",
  "answer": "public class Orchestra\n{\n    private Musician[] arrM;\n    private int count;\n    public Orchestra(int max) { arrM = new Musician[max]; count = 0; }\n    public void Add(Musician m) { arrM[count] = m; count++; }\n    public int GetCount() { return count; }\n    public Musician GetMusician(int i) { return arrM[i]; }\n\n    public bool Insert(Musician musician)\n    {\n        if (count == arrM.Length)\n            return false;\n        int place = count;\n        if (musician.GetInstrum() is Bow)\n            place = 0;\n        if (musician.GetInstrum() is Wind)\n        {\n            place = 0;\n            while (arrM[place].GetInstrum() is Bow)\n                place++;\n        }\n        for (int i = count; i > place; i--)\n            arrM[i] = arrM[i - 1];\n        arrM[place] = musician;\n        count++;\n        return true;\n    }\n}\n"
 },
 "b26-11a": {
  "title": "הבנאים החסרים",
  "shown": "",
  "answer": "public class Father\n{\n    private static int st = 0;\n    protected int num;\n    public Father()\n    {\n        st++;\n        num = 9;\n    }\n    public Father(int num)\n    {\n        this.num = num;\n    }\n    public override string ToString() { return \"st=\" + st + \", num=\" + num; }\n}\n\npublic class Son : Father\n{\n    private char ch;\n    public Son(int num, char ch) : base()\n    {\n        this.num = num;\n        this.ch = ch;\n    }\n    public Son(int num) : base(num)\n    {\n        ch = 'Z';\n    }\n    public override string ToString()\n    {\n        return base.ToString() + \", ch=\" + ch;\n    }\n}\n"
 }
};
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
if (typeof module !== "undefined" && module.exports) module.exports = { QS, MORE, EX, TOTAL, grade, esc, skeleton, LX, LANGS, DEFAULT_LANG, langOf };
