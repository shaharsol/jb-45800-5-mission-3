# jb-45800-5-mission-3 — מערכת ניהול פגישות

אפליקציית Full Stack לניהול פגישות קבוצות פיתוח.

| רכיב | טכנולוגיה |
|------|-----------|
| Frontend | React + TypeScript |
| Backend | Node.js + Express + TypeScript |
| Database | MySQL 8 (Docker) |

**Repository:** https://github.com/maorsef/jb-45800-5-mission-3

---

## דרישות מקדימות (לפני ההרצה)

1. **Node.js** גרסה 18 ומעלה — [nodejs.org](https://nodejs.org/)
2. **Docker Desktop** — מותקן **ופועל** (חייב להיות Running)
3. **Git**

---

## הוראות הרצה למרצה — צעד אחר צעד

### 1. הורדת הפרויקט

```bash
git clone https://github.com/maorsef/jb-45800-5-mission-3.git
cd jb-45800-5-mission-3
```

### 2. התקנת כל התלויות (פעם אחת)

```bash
npm install
```

פקודה זו מתקינה אוטומטית גם את תלויות ה-Backend וגם את תלויות ה-Frontend.

### 3. הרצת האפליקציה (פקודה אחת)

```bash
npm start
```

**מה קורה אחרי `npm start`?**

| שלב | פעולה |
|-----|--------|
| 1 | נוצר קובץ `Backend/.env` (אם לא קיים) |
| 2 | MySQL עולה ב-Docker עם טבלאות ונתוני דוגמה |
| 3 | Backend עולה על פורט **4000** |
| 4 | Frontend (React) עולה על פורט **3000** |

### 4. פתיחה בדפדפן

לאחר שהטרמינל מציג `Compiled successfully`, פתח:

**http://localhost:3000**

---

## כתובות השירותים

| שירות | כתובת |
|-------|--------|
| Frontend (ממשק משתמש) | http://localhost:3000 |
| Backend (API) | http://localhost:4000 |
| בדיקת תקינות Backend | http://localhost:4000/health |
| MySQL | localhost:3306 |

---

## פקודות נוספות

```bash
npm run db:down     # עצירת MySQL
npm run db:reset    # איפוס מסד הנתונים (מחיקה + יצירה מחדש עם נתוני דוגמה)
```

---

## מבנה הפרויקט

```
jb-45800-5-mission-3/
├── Backend/              # API — Express + TypeScript
├── frontend/             # UI — React + TypeScript
├── Database/             # script SQL לעיון
├── docker-compose.yml    # הגדרת MySQL
├── package.json          # scripts להרצה בפקודה אחת
└── README.md
```

---

## פתרון בעיות נפוצות

### Docker לא פועל
```
Error: failed to connect to the docker API
```
**פתרון:** הפעל את Docker Desktop, המתן עד שיהיה Running, והרץ שוב `npm start`.

### פורט 3000 או 4000 תפוס
**פתרון:** סגור תהליכים קודמים (טרמינלים פתוחים עם `npm start`) והרץ שוב.

### פורט 3306 תפוס (MySQL מקומי)
**פתרון:** עצור MySQL מקומי, או שנה את הפורט ב-`docker-compose.yml`.

### מסד נתונים ריק / אין קבוצות
**פתרון:**
```bash
npm run db:reset
npm start
```

### שגיאת חיבור ל-Backend
**פתרון:** המתן 10–15 שניות ל-MySQL להיטען, ואז הרץ שוב `npm start`.

---

## בדיקה מהירה שהכל עובד

1. פתח http://localhost:3000 — דף הבית נטען
2. עבור ל**פגישות** — מופיעות 5 קבוצות ב-dropdown
3. בחר קבוצה — מוצגות פגישות
4. http://localhost:4000/health — מחזיר `{ "status": "ok" }`
