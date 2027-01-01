// bt_pages.js (made from skin_pages.js): the pupil's places: היום, נושאים, ההתקדמות שלי, and the topic cards of a subject.
// Everything is read from what the practice pages keep on this computer (topic_meter.js counts it); signing in brings the
// account's copy a little later, and the page draws itself again.
"use strict";
(function () {
  const T = [{"id": "recursion-1", "s": "data-structures", "t": "רקורסיה חלק א", "d": "פעולה שקוראת לעצמה: תנאי עצירה, צעד רקורסיבי, וחזרת הערכים, מרובע אחרי מרובע.", "steps": [{"t": "שיעור", "h": "data-structures/recursion-1/"}, {"t": "תרגול 1", "h": "data-structures/recursion-1/practice.html", "p": 0, "n": 5, "u": "תרגילים"}, {"t": "תרגול 2", "h": "data-structures/recursion-1/practice2.html", "p": 1, "n": 5, "u": "תרגילים"}, {"t": "תרגול 3", "h": "data-structures/recursion-1/practice3.html", "p": 2, "n": 10, "u": "תרגילים"}, {"t": "תרגול 4", "h": "data-structures/recursion-1/practice4.html", "p": 3, "n": 10, "u": "תרגילים"}, {"t": "כתיבת קוד", "h": "data-structures/recursion-1/code.html", "p": 4, "n": 18, "u": "תרגילים"}], "code": null}, {"id": "complexity-1", "s": "data-structures", "t": "סיבוכיות", "d": "כמה פעולות מתבצעות, ומה קורה כשהקלט גדל? הסבר עם דוגמאות, תרגול בשתי רמות, וכתיבת קוד שנבדק גם ביעילות.", "steps": [{"t": "שיעור", "h": "data-structures/complexity-1/"}, {"t": "תרגול קל", "h": "data-structures/complexity-1/quiz.html", "p": 0, "n": 10, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "data-structures/complexity-1/quiz2.html", "p": 1, "n": 12, "u": "שאלות"}, {"t": "תרגיל מקיף", "h": "data-structures/complexity-1/quiz3.html", "p": 2, "n": 13, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "data-structures/complexity-1/code.html", "x": 1}], "code": "quiz.html"}, {"id": "queue", "s": "data-structures", "t": "תור", "d": "מי שנכנס ראשון יוצא ראשון: הכנסה, הוצאה, מעבר על תור ושמירה עליו. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "data-structures/queue/"}, {"t": "תרגול קל", "h": "data-structures/queue/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "data-structures/queue/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "data-structures/queue/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "data-structures/queue/code.html", "p": 3, "n": 4, "u": "תרגילים"}, {"t": "פתרון שאלות מבגרות", "h": "data-structures/queue/bagrut.html", "x": 1}], "code": "quiz.html"}, {"id": "linked-list", "s": "data-structures", "t": "רשימה מקושרת", "d": "חוליות שמצביעות זו על זו: מעבר על רשימה, הוספה, מחיקה ורקורסיה. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "data-structures/linked-list/"}, {"t": "תרגול קל", "h": "data-structures/linked-list/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "data-structures/linked-list/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "data-structures/linked-list/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "data-structures/linked-list/code.html", "p": 3, "n": 5, "u": "תרגילים"}, {"t": "פתרון שאלות מבגרות", "h": "data-structures/linked-list/bagrut.html", "x": 1}], "code": "quiz.html"}, {"id": "binary-tree", "s": "data-structures", "t": "עץ בינארי", "d": "צמתים עם בן שמאלי ובן ימני: סריקות, גובה, עלים ועץ חיפוש. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "data-structures/binary-tree/"}, {"t": "תרגול קל", "h": "data-structures/binary-tree/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "data-structures/binary-tree/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "data-structures/binary-tree/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "data-structures/binary-tree/code.html", "p": 3, "n": 5, "u": "תרגילים"}, {"t": "פתרון שאלות מבגרות", "h": "data-structures/binary-tree/bagrut.html", "x": 1}], "code": "quiz.html"}, {"id": "conditions", "s": "fundamentals", "t": "תנאים if", "d": "התוכנית מחליטה מה לעשות: if, else, else if, ותנאים מורכבים. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "fundamentals/conditions/"}, {"t": "תרגול קל", "h": "fundamentals/conditions/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "fundamentals/conditions/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "fundamentals/conditions/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "fundamentals/conditions/code.html", "p": 3, "n": 5, "u": "תרגילים"}], "code": "quiz.html"}, {"id": "while-loops", "s": "fundamentals", "t": "לולאות while", "d": "חוזרים כל עוד התנאי נכון: ספירה, פירוק מספר לספרות, ועצירה בזמן. שיעור, ארבעה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "fundamentals/while-loops/"}, {"t": "תרגול קל", "h": "fundamentals/while-loops/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "fundamentals/while-loops/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "fundamentals/while-loops/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה מאוד", "h": "fundamentals/while-loops/quiz4.html", "p": 3, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "fundamentals/while-loops/code.html", "p": 4, "n": 9, "u": "תרגילים"}], "code": "quiz.html"}, {"id": "for-loops", "s": "fundamentals", "t": "לולאות for", "d": "טבלת מעקב, מה הפלט, וארבע דרכים לפתור, בסגנון המבחן. ועשרה תרגילי כתיבת קוד בלולאה אחת. ב-Java.", "steps": [{"t": "תרגול", "h": "fundamentals/for-loops/practice.html", "p": 0, "n": 13, "u": "תרגילים"}, {"t": "כתיבת קוד", "h": "fundamentals/for-loops/code.html", "p": 1, "n": 10, "u": "תרגילים"}], "code": null}, {"id": "nested-loops", "s": "fundamentals", "t": "לולאות מקוננות", "d": "לולאה בתוך לולאה: טבלאות, משולשים, זוגות וספירת סיבובים. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "fundamentals/nested-loops/"}, {"t": "תרגול קל", "h": "fundamentals/nested-loops/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "fundamentals/nested-loops/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "fundamentals/nested-loops/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "fundamentals/nested-loops/code.html", "p": 3, "n": 5, "u": "תרגילים"}], "code": "quiz.html"}, {"id": "arrays-1", "s": "fundamentals", "t": "מערכים", "d": "סכום, מקסימום, חיפוש, מיון והיפוך: כותבים פעולות על מערכים ב-Java, חלק בלולאה וחלק ברקורסיה.", "steps": [{"t": "כתיבת קוד", "h": "fundamentals/arrays-1/code.html", "p": 0, "n": 10, "u": "תרגילים"}], "code": "code.html"}, {"id": "strings", "s": "fundamentals", "t": "מחרוזות", "d": "טקסט בתוך משתנה: אורך, תווים, חיבור ולולאה על המחרוזת. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "fundamentals/strings/"}, {"t": "תרגול קל", "h": "fundamentals/strings/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "fundamentals/strings/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "fundamentals/strings/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "fundamentals/strings/code.html", "p": 3, "n": 5, "u": "תרגילים"}], "code": "quiz.html"}, {"id": "methods", "s": "fundamentals", "t": "פעולות", "d": "כותבים פעם אחת ומשתמשים הרבה: פרמטרים, return וקריאה לפעולה. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "fundamentals/methods/"}, {"t": "תרגול קל", "h": "fundamentals/methods/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "fundamentals/methods/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "fundamentals/methods/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "fundamentals/methods/code.html", "p": 3, "n": 5, "u": "תרגילים"}], "code": "quiz.html"}, {"id": "arrays-2", "s": "fundamentals", "t": "מטלה: מערכים של מספרים", "d": "ממוצע, הפרש בין הגדול לקטן, וזוגיים כפול אי-זוגיים. שלוש פעולות על מערך.", "steps": [{"t": "כתיבת קוד", "h": "fundamentals/arrays-2/code.html", "p": 0, "n": 3, "u": "תרגילים"}], "code": null, "hide": 1}, {"id": "classes", "s": "oop", "t": "מחלקות ועצמים", "d": "בונים טיפוס משלנו: תכונות, בנאים, פעולות והפניות. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "oop/classes/"}, {"t": "תרגול קל", "h": "oop/classes/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "oop/classes/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "oop/classes/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "oop/classes/code.html", "p": 3, "n": 4, "u": "תרגילים"}], "code": "quiz.html"}, {"id": "class-arrays", "s": "oop", "t": "מערך של עצמים ו-static", "d": "מחלקה שמחזיקה מערך של עצמים ומונה, ותכונות ששייכות לכל המחלקה. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "oop/class-arrays/"}, {"t": "תרגול קל", "h": "oop/class-arrays/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "oop/class-arrays/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "oop/class-arrays/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "oop/class-arrays/code.html", "p": 3, "n": 4, "u": "תרגילים"}], "code": "quiz.html"}, {"id": "inheritance", "s": "oop", "t": "ירושה", "d": "מחלקה שמקבלת את כל מה שיש למחלקה אחרת ומוסיפה עליו. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "oop/inheritance/"}, {"t": "תרגול קל", "h": "oop/inheritance/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "oop/inheritance/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "oop/inheritance/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "oop/inheritance/code.html", "p": 3, "n": 4, "u": "תרגילים"}, {"t": "פתרון שאלות מבגרות", "h": "oop/inheritance/bagrut.html", "x": 1}], "code": "quiz.html"}, {"id": "polymorphism", "s": "oop", "t": "פולימורפיזם", "d": "משתנה מטיפוס הבסיס, מערך מעורב, המרות, is ומחלקה מופשטת. שיעור, שלושה תרגולים וכתיבת קוד.", "steps": [{"t": "שיעור", "h": "oop/polymorphism/"}, {"t": "תרגול קל", "h": "oop/polymorphism/quiz.html", "p": 0, "n": 8, "u": "שאלות"}, {"t": "תרגול בינוני", "h": "oop/polymorphism/quiz2.html", "p": 1, "n": 8, "u": "שאלות"}, {"t": "תרגול קשה", "h": "oop/polymorphism/quiz3.html", "p": 2, "n": 8, "u": "שאלות"}, {"t": "כתיבת קוד", "h": "oop/polymorphism/code.html", "p": 3, "n": 4, "u": "תרגילים"}, {"t": "פתרון שאלות מבגרות", "h": "oop/polymorphism/bagrut.html", "x": 1}], "code": "quiz.html"}], UP = document.currentScript.dataset.up || "";
  const IC = {"check": "<path d=\"M5 13l4 4 10-10\"/>", "go": "<path d=\"M15 5l-7 7 7 7\"/>"};
  const ic = (k) => `<svg class="skn" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const read = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } };
  const raw = (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };

  // the state of one topic: every step with how much of it is done, and the step to do now
  function look(t) {
    const seen = read("benzteach-seen");
    const steps = t.steps.map((s) => (s.x ? { ...s, d: 0, n: 1 } : s.p === undefined ? { ...s, d: seen[t.id] ? 1 : 0, n: 1, lesson: true } : { ...s, d: window.btPart(t.id, s.p) }));
    const work = steps.some((s) => !s.lesson && s.d);
    steps.forEach((s, i) => { s.done = s.d >= s.n || (s.lesson && steps.slice(i + 1).some((x) => x.d)); });
    const half = steps.findIndex((s) => !s.done && !s.x && !s.lesson && s.d), now = half >= 0 ? half : steps.findIndex((s) => !s.done && !s.x), qs = steps.filter((s) => !s.lesson && !s.x);
    const n = qs.reduce((a, s) => a + s.n, 0), d = qs.reduce((a, s) => a + s.d, 0);
    return { t, steps, now, n, d, work, full: n > 0 && d === n, begun: work || steps.some((s) => s.done), pc: d === n ? 100 : Math.min(99, Math.round(100 * d / n)) };
  }
  const every = () => T.filter((t) => t.steps.length).map(look), all = () => every().filter((x) => !x.t.hide || x.begun);   // hide = homework: only in its task, or once begun
  const href = (s) => UP + s.h;
  const count = (s) => (s.x ? "תוספת" : s.lesson ? "" : `${s.n} ${s.u}`);
  const where = (x) => { const s = x.steps[x.now]; if (!s) return "הכול הושלם"; return s.lesson || !s.d ? s.t + (s.lesson ? "" : " · " + count(s)) : `${s.t} · ${s.u === "שאלות" ? "שאלה" : "תרגיל"} ${s.d + 1} מתוך ${s.n}`; };
  const bar = (pc) => `<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><i style="width:${pc}%"></i></div>`;
  const list = (x) => `<ol class="psteps">${x.steps.map((s, i) => `<li class="${s.done ? "done" : i === x.now ? "cur" : ""}"><a href="${href(s)}"><span class="dot">${s.done ? ic("check") : ""}</span>${esc(s.t)}<span class="n">${s.done ? "הושלם" : s.d ? `${s.d} מתוך ${s.n}` : i === x.now ? "עכשיו" : count(s)}</span></a></li>`).join("")}</ol>`;
  const act = (x) => (x.full ? "לחזור על הנושא" : x.begun ? "להמשיך מכאן" : "להתחיל");
  const goal = (x) => href(x.steps[x.now < 0 ? 0 : x.now]);

  // a teacher's own way in, first on the home page ("uid:1" = also the project tracker of all the pupils)
  const teacher = () => raw("bt-teacher");
  const teachCard = () => `<section class="pcard now"><span class="tag">מורה</span><h2>הכיתות שלי</h2><p class="quiet">קוד לכיתה, משימות, והתקדמות התלמידים</p><a class="btn main wide" href="${UP}teach/">לכיתות שלי</a>${/:1$/.test(teacher()) ? `<a class="btn wide" href="${UP}android/progress/teacher.html">מעקב פרויקטים, כיתה י״ב</a>` : ""}</section>`;
  const joined = () => !!raw("bt-class");
  const joinCard = () => (joined() ? "" : `<section class="pcard"><div><strong>יש לך קוד כיתה?</strong><p class="quiet">עם הקוד המורה רואה את ההתקדמות שלך.</p></div><button class="btn wide" type="button" data-join>להצטרף לכיתה</button></section>`);

  // what the teacher sent to the class (bt-tasks, read by the account box on this page): [{topic, parts, due, upto, note}]
  const DAY = 864e5, dayOf = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  // «up to exercise 5»: the step ends there, and only exercises 1 to 5 are counted (btPart)
  const upTo = (id, s, u) => { if (!(Number.isInteger(u) && u > 0 && s.u === "תרגילים" && u < s.n)) return s; const d = window.btPart(id, s.p, null, u); return { ...s, t: `${s.t}, עד תרגיל ${u}`, n: u, d, done: d >= u }; };
  function tasks(L) {
    const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), A = read("bt-tasks");
    return (Array.isArray(A) ? A : []).filter((k) => k && /^\d{4}-\d\d-\d\d$/.test(k.due) && Array.isArray(k.parts)).map((k) => {
      const x = L.find((o) => o.t.id === k.topic); if (!x) return null;
      const steps = [...new Set(k.parts)].filter((i) => Number.isInteger(i) && x.steps[i] && !x.steps[i].x).sort((a, b) => a - b).map((i) => upTo(k.topic, x.steps[i], k.upto && k.upto[i])); if (!steps.length) return null;
      const d = dayOf(k.due), left = Math.round((d - t0) / DAY), at = steps.findIndex((s) => !s.done);
      const due = left === 0 ? "עד היום" : left === 1 ? "עד מחר" : left < 0 ? "המועד עבר, עוד אפשר להשלים" : "עד " + d.toLocaleDateString("he-IL", left < 7 ? { weekday: "long" } : { weekday: "long", day: "numeric", month: "long" });
      return { t: x.t, steps, now: at, left, due, done: at < 0, note: typeof k.note === "string" ? k.note : "" };
    }).filter((k) => k && (k.done ? k.left >= 0 : k.left >= -7)).sort((a, b) => (a.done - b.done) || a.left - b.left);
  }
  const taskCard = (k) => (k.done ? `<section class="pcard taskdone"><strong>סיימת את המשימה: ${esc(k.t.t)}</strong><p class="quiet">המורה רואה שסיימת.</p></section>`
    : `<section class="pcard now task"><span class="tag">משימה מהמורה · ${k.due}</span><h2>${esc(k.t.t)}</h2>${k.note ? `<p class="tnote">${esc(k.note)}</p>` : ""}${list(k)}<a class="btn main wide" href="${href(k.steps[k.now])}">${k.now || k.steps[0].d ? "להמשיך במשימה" : "להתחיל את המשימה"}</a></section>`);

  // the topic after the last one, in its own subject; a pupil with nothing yet begins with the basics
  const following = (L, last) => { const at = L.find((o) => o.t.id === last) || L.filter((o) => o.full).pop(), sec = at ? at.t.s : "fundamentals", S = L.filter((o) => o.t.s === sec), i = at ? S.indexOf(at) : -1;
    return S.slice(i + 1).concat(S.slice(0, i + 1), L.filter((o) => o.t.s === "fundamentals"), L).find((o) => !o.full); };

  function today(box) {
    const L = all(), last = read("benzteach-last").t, name = raw("bt-name"), hi = name === "-" ? "" : name;
    const open = L.filter((x) => x.begun && !x.full), x = open.find((o) => o.t.id === last) || open[0];
    document.body.classList.toggle("stranger", !name && !joined() && !teacher() && !L.some((o) => o.begun));
    if (document.body.classList.contains("stranger")) { box.innerHTML = ""; return; }
    if (teacher()) {
      box.innerHTML = `<div class="phead"><h1>שלום${hi ? " " + esc(hi) : ""}</h1><p class="sub">הכיתות והחומר במקום אחד.</p></div>` + teachCard()
        + `<section class="pcard"><h2>החומר והתרגולים</h2><p class="quiet">כל השיעורים והתרגולים, כמו שהתלמידים רואים.</p><a class="btn wide" href="${UP}topics/">לכל הנושאים</a></section>`;
      return;
    }
    const K = tasks(every()), busy = K.some((k) => !k.done), sent = (o) => K.some((k) => !k.done && k.t.id === o.t.id);
    const next = x && sent(x) ? open.find((o) => !sent(o)) : x || (busy ? null : following(L, last)), others = open.filter((o) => o !== next && !sent(o)).slice(0, 3);
    box.innerHTML = `<div class="phead"><h1>שלום${hi ? " " + esc(hi) : ""}</h1><p class="sub">${busy ? "יש משימה מהמורה." : x ? "ממשיכים מאיפה שעצרת." : next ? "אפשר להתחיל נושא חדש." : "סיימת את כל הנושאים. כל הכבוד!"}</p></div>`
      + K.map(taskCard).join("") + (next ? `<section class="pcard${busy ? "" : " now"}"><span class="tag">${x ? "להמשיך מאיפה שעצרת" : "הנושא הבא"}</span><h2>${esc(next.t.t)}</h2><div>${bar(next.pc)}<p class="quiet">${where(next)}</p></div><a class="btn main wide" href="${goal(next)}">${act(next)}</a></section><section class="pcard flat">${list(next)}</section>` : "")
      + (others.length ? `<h2 class="psub">נושאים שהתחלת</h2><section class="pcard flat">${others.map(row).join("")}</section>` : "") + joinCard();
  }
  const row = (x) => `<a class="prow" href="${x.t.hide ? goal(x) : `${UP}${x.t.s}/#${x.t.id}`}"><span class="pt"><strong>${esc(x.t.t)}</strong><span class="quiet">${x.full ? "הושלם" : x.begun ? where(x) : (x.steps.length === 1 ? "חלק אחד" : x.steps.length + " חלקים")}</span></span>${x.full ? `<span class="okdot">${ic("check")}</span>` : x.d ? `<span class="pc">${x.pc}%</span>` : ""}${ic("go")}</a>`;

  function topics(box) {
    const L = all();
    box.querySelectorAll("[data-sec]").forEach((e) => { e.innerHTML = L.filter((x) => x.t.s === e.dataset.sec).map(row).join(""); });
  }

  function mine(box) {
    const L = all(), b = L.filter((x) => x.begun), full = L.filter((x) => x.full), q = L.reduce((a, x) => a + x.steps.filter((s) => s.u === "שאלות").reduce((z, s) => z + s.d, 0), 0), c = L.reduce((a, x) => a + x.steps.filter((s) => s.u === "תרגילים").reduce((z, s) => z + s.d, 0), 0);
    box.innerHTML = !b.length
      ? `<section class="pcard empty"><strong>עוד אין כאן התקדמות</strong><p class="quiet">אחרי התרגול הראשון יופיע כאן מה כבר נעשה ומה נשאר.</p><a class="btn main wide" href="${UP}topics/">לבחור נושא</a></section>` + save()
      : `<section class="pcard nums"><div><strong>${q}</strong><span class="quiet">שאלות</span></div><div><strong>${c}</strong><span class="quiet">תרגילים</span></div><div><strong>${full.length}</strong><span class="quiet">נושאים שהושלמו</span></div></section>`
        + b.sort((x, y) => (x.full - y.full) || y.pc - x.pc).map((x) => `<section class="pcard topicline"><div class="tl"><strong>${esc(x.t.t)}</strong><span class="quiet">${x.d} מתוך ${x.n}</span></div>${bar(x.pc)}<div class="tl"><span class="quiet">${x.full ? "הושלם" : where(x)}</span>${x.full && x.t.code ? `<a href="${UP}${x.t.s}/${x.t.id}/${x.t.code}">לקוד הסיום</a>` : `<a href="${goal(x)}">${act(x)}</a>`}</div></section>`).join("") + save();
  }
  const save = () => (raw("bt-name") ? "" : `<section class="pcard"><div><strong>ההתקדמות שמורה רק במכשיר הזה</strong><p class="quiet">אחרי כניסה אפשר להמשיך מכל מחשב וטלפון.</p></div><button class="btn wide" type="button" data-signin>כניסה</button></section>`);

  function section() {   // the cards themselves are in the page; here they get their state
    const L = all(); let pick = location.hash.slice(1);
    if (!L.some((x) => x.t.id === pick)) { const here = L.filter((x) => document.getElementById(x.t.id)); pick = ((here.find((x) => x.begun && !x.full) || here.find((x) => !x.full) || here[0] || {}).t || {}).id; }
    L.forEach((x) => {
      const c = document.getElementById(x.t.id); if (!c || !c.classList.contains("ptopic")) return;
      c.classList.toggle("full", x.full);
      c.querySelector("[data-bar]").innerHTML = bar(x.pc) + `<p class="quiet">${x.full ? "הושלם" : x.begun ? `${x.pc}% · ${where(x)}` : count2(x)}</p>`;
      const a = c.querySelector("a.act"); a.href = goal(x); a.textContent = act(x); a.classList.toggle("main", x.t.id === pick);
      const d = c.querySelector("details"); d.querySelector("[data-steps]").innerHTML = list(x);
      if (!d.dataset.set) { d.dataset.set = 1; d.open = x.t.id === pick; }
    });
    if (location.hash && !section.gone) { section.gone = 1; const e = document.getElementById(pick); if (e) e.scrollIntoView({ block: "start" }); }
  }
  const count2 = (x) => { const u = (n) => x.steps.filter((s) => s.u === n).reduce((a, s) => a + s.n, 0), a = u("שאלות"), b = u("תרגילים"); return [x.steps[0].lesson && "שיעור", a && a + " שאלות", b && b + " תרגילים"].filter(Boolean).join(" · "); };

  function draw() {
    const m = document.querySelector("[data-place]"); if (!m) return;
    const y = scrollY; ({ today, topics, mine, section })[m.dataset.place](m); if (scrollY !== y && section.gone !== 1) scrollTo(0, y);
  }
  // the account box: open it, and with cls also its class-code form
  window.btSignIn = (cls) => {
    const d = document.querySelector(".acctmenu"); if (!d) return; d.open = true; scrollTo(0, 0);
    if (cls && !d.querySelector("#btCode")) { const b = d.querySelector(".acctclsbtn"); if (b) b.click(); }
    const f = (cls && d.querySelector("#btCode")) || d.querySelector("input,button"); if (f) f.focus();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-join],[data-signin],[data-pupil]"); if (!b) return;
    if ("pupil" in b.dataset) { const p = document.getElementById("pupilWays"); p.hidden = !p.hidden; b.setAttribute("aria-expanded", String(!p.hidden)); return; }
    e.stopPropagation(); window.btSignIn("join" in b.dataset);
  }, true);
  let was = null;
  const keys = () => { try { return Object.keys(localStorage); } catch (e) { return []; } };
  const again = () => { const now = JSON.stringify(keys().filter((k) => /^(benzteach-|bt-name|bt-class|bt-tasks|bt-teacher)/.test(k)).sort().map(raw)); if (now !== was) { was = now; draw(); } };
  again(); addEventListener("storage", again); addEventListener("pageshow", again); addEventListener("bt-name", again);
  setInterval(() => { if (!document.hidden) again(); }, 1500);   // signing in brings the account's progress a little later
})();
