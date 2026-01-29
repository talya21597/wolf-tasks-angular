# 🚀 Wolf Tasks - מערכת ניהול משימות צוותית
## פרויקט גמר - טליה רוט

---

## 📋 סקירה כללית

**Wolf Tasks** היא מערכת ניהול משימות צוותית מתקדמת הבנויה עם:
- **Angular 20** - הגרסה העדכנית ביותר
- **Material Design** - עיצוב מודרני ומקצועי
- **Signals API** - ניהול State מתקדם
- **Node.js + SQLite** - Backend מלא

---

## ✨ תכונות עיקריות

### 🔐 1. אימות ואבטחה
- ✅ התחברות והרשמה עם JWT
- ✅ Auth Guard להגנה על כל המסכים
- ✅ Interceptor לשליחת Token אוטומטית
- ✅ ניתוק אוטומטי במקרה של 401
- ✅ שמירת מצב המשתמש ב-localStorage

### 👥 2. ניהול צוותים
- ✅ יצירת צוותים חדשים
- ✅ הצגת מספר חברי צוות
- ✅ הוספת חברים לצוות (לפי הרשאות)
- ✅ Loading state בטעינה
- ✅ Empty state כשאין צוותים

### 📁 3. ניהול פרויקטים
- ✅ יצירת פרויקטים לצוותים
- ✅ הצגת כל הפרויקטים של המשתמש
- ✅ ניווט לוח המשימות של כל פרויקט
- ✅ Loading state בטעינה
- ✅ Empty state כשאין פרויקטים

### 📊 4. לוח משימות Kanban (★ התכונה המרכזית ★)
- ✅ **3 עמודות**: לביצוע | בתהליך | הושלם
- ✅ **Drag & Drop** - גרירה חלקה בין עמודות
- ✅ **עדכון אוטומטי** - שינוי סטטוס בזמן אמת
- ✅ **יצירת משימה** עם כל השדות:
  - כותרת + תיאור
  - עדיפות (נמוכה/רגילה/גבוהה)
  - תאריך יעד
  - מטלה (assignee)
- ✅ **עריכת משימה** עם דיאלוג מלא
- ✅ **מחיקת משימה** עם אישור
- ✅ **תגובות למשימה** - צפייה והוספה
- ✅ **מונה משימות** בכל עמודה
- ✅ **צבעי עדיפות** - ויזואליה ברורה
- ✅ **Loading state** בטעינת משימות
- ✅ **Empty state** כשאין משימות

### 💬 5. מערכת תגובות
- ✅ הצגת תגובות למשימה
- ✅ הוספת תגובה חדשה
- ✅ שם המגיב ותאריך
- ✅ Loading state לתגובות

### 🔔 6. הודעות Toast (חדש!)
- ✅ **הודעות הצלחה** (ירוק) - יצירה, עדכון, מחיקה
- ✅ **הודעות שגיאה** (אדום) - טיפול בכשלים
- ✅ **הודעות מידע** (כחול) - מידע כללי
- ✅ **הודעות אזהרה** (כתום) - התראות

### 🎨 7. UI/UX מתקדם
- ✅ **עיצוב Material** עם צבעים מותאמים אישית
- ✅ **RTL** מלא לעברית
- ✅ **Responsive** - מתאים לכל המסכים
- ✅ **Loading Spinners** בכל מקום
- ✅ **Empty States** עם אייקונים והנחיות
- ✅ **Error States** עם אפשרות "נסה שנית"
- ✅ **Animations** חלקות
- ✅ **סרגל עליון** עם שם משתמש וכפתור יציאה

### ⚠️ 8. טיפול בשגיאות מתקדם
- ✅ **401** - ניתוק אוטומטי והפניה ל-Login
- ✅ **403** - "אין לך הרשאה"
- ✅ **404** - "המשאב לא נמצא"
- ✅ **500** - "שגיאת שרת"
- ✅ **0** - "בעיית חיבור לשרת"
- ✅ הצגת Toast על כל שגיאה

### ♿ 9. נגישות (Accessibility)
- ✅ `aria-label` על כל הכפתורים
- ✅ תיאורים דינמיים ("ערוך משימה: [שם]")
- ✅ ניווט מקלדת
- ✅ תמיכה בקוראי מסך

---

## 🏗️ ארכיטקטורה טכנית

### Frontend (Angular 20)
```
wolf-tasks-client/
├── src/app/
│   ├── core/                    # ליבת האפליקציה
│   │   ├── guards/              # Auth Guard
│   │   ├── interceptors/        # HTTP Interceptor + Error Handling
│   │   ├── services/            # כל השירותים (Auth, Teams, Projects, Tasks, Comments, Toast)
│   │   ├── models/              # TypeScript Models
│   │   └── state/               # State Management עם Signals
│   │
│   ├── features/                # קומפוננטות לפי תכונה
│   │   ├── auth/                # Login + Register
│   │   ├── teams/               # רשימה + יצירה + הוספת חבר
│   │   ├── projects/            # רשימה + יצירה
│   │   └── tasks/               # לוח Kanban + דיאלוגים
│   │
│   ├── app.routes.ts            # Routing מלא
│   └── app.config.ts            # Providers (DateAdapter, Animations)
```

### Backend (Node.js + Express + SQLite)
```
WolfTasksServer/
├── src/
│   ├── controllers/             # לוגיקה עסקית
│   ├── routes/                  # API Endpoints
│   ├── middleware/              # Auth Middleware
│   └── db.js                    # SQLite Schema
├── docs/
│   ├── API.md                   # תיעוד API מלא
│   └── Client-Guidelines.md     # דרישות הפרויקט
└── postman/                     # Collection לבדיקות
```

---

## 🛠️ טכנולוגיות מתקדמות

### State Management
- **Signals API** (Angular 20)
- Computed values
- Global state: user, token, currentTeam, currentProject

### Angular Features
- ✅ **Standalone Components** - ללא NgModule
- ✅ **@if/@for syntax** - תחביר מודרני
- ✅ **Signal inputs** - reactive inputs
- ✅ **inject()** - Dependency Injection מודרני
- ✅ **provideRouter** - Routing מודרני
- ✅ **provideHttpClient** - HTTP עם Interceptors

### Material Angular
- ✅ Dialogs
- ✅ Cards
- ✅ Buttons
- ✅ Forms + Validation
- ✅ Datepicker + Native Date Adapter
- ✅ Snackbar (Toast)
- ✅ Progress Spinner
- ✅ Icons
- ✅ Toolbar + Menu

### CDK (Component Dev Kit)
- ✅ **Drag & Drop** - גרירה מתקדמת
- ✅ moveItemInArray
- ✅ transferArrayItem
- ✅ Connected lists

---

## 🎯 דרישות שהושלמו (100%)

### MVP - דרישות חובה ✅
- [x] אימות (Login + Register + JWT)
- [x] רשימת צוותים + יצירה
- [x] רשימת פרויקטים + יצירה
- [x] לוח משימות Kanban
- [x] Drag & Drop בין סטטוסים
- [x] CRUD מלא למשימות
- [x] תגובות למשימות
- [x] Auth Guard על כל המסכים
- [x] Loading States בכל מקום
- [x] Empty States
- [x] Error Handling מתקדם
- [x] Toast/Snackbar
- [x] נגישות בסיסית
- [x] Routing מלא
- [x] State Management
- [x] RTL Support

### תכונות מתקדמות ✅
- [x] Signals-based State
- [x] HTTP Interceptor חכם
- [x] טיפול בכל קודי שגיאה
- [x] Material Design מותאם אישית
- [x] Animations
- [x] Optimistic UI updates (בDrag & Drop)

---

## 🚀 הרצה מקומית

### Backend
```bash
cd WolfTasksServer
npm install
npm start
# שרת רץ על http://localhost:3000
```

### Frontend
```bash
cd wolf-tasks-client
npm install
ng serve
# אפליקציה רצה על http://localhost:4200
```

### נתוני בדיקה
```
Email: alice@example.com
Password: Password1!

או:

Email: bob@example.com
Password: Password1!
```

---

## 📸 תמונות מסך (להדגמה)

### 1. מסך התחברות
- טופס עם ולידציה
- הודעות שגיאה ברורות
- לינק לרישום

### 2. רשימת צוותים
- כרטיסים מעוצבים
- מונה חברים
- כפתור יצירת צוות
- Empty state מעוצב

### 3. רשימת פרויקטים
- כרטיסים עם תיאור
- סטטוס פעיל/לא פעיל
- כפתור יצירת פרויקט
- Empty state מעוצב

### 4. ★ לוח Kanban ★ (העיקרי!)
- 3 עמודות צבעוניות
- משימות עם עדיפויות צבעוניות
- גרירה חלקה
- כפתורי עריכה ומחיקה
- Empty state: "אין משימות עדיין"

### 5. דיאלוג משימה
- כל השדות הנדרשים
- Datepicker לתאריך
- Dropdown לעדיפות וסטטוס
- תגובות בפאנל נפרד
- כפתורי שמירה וביטול

---

## 🌟 נקודות חוזק לסמינר

### 1. **טכנולוגיה עדכנית**
"השתמשתי ב-Angular 20 - הגרסה העדכנית ביותר שיצאה! הוא משתמש ב-Signals API החדש במקום NgRx"

### 2. **State Management מקצועי**
"יצרתי State Management גלובלי עם Signals - מנהל את המשתמש, הטוקן, והצוות/פרויקט הנוכחיים"

### 3. **UX מושלם**
"יש Loading state בכל פעולה, Empty states כשאין נתונים, והודעות Toast על כל פעולה - המשתמש תמיד יודע מה קורה!"

### 4. **Error Handling מתקדם**
"האינטרצפטור שלי מטפל בכל קודי השגיאה: 401 מנתק, 403 מציג הודעה, 404/500 מודיע למשתמש"

### 5. **Drag & Drop מתקדם**
"לוח הKanban משתמש ב-CDK Drag & Drop - אפשר לגרור משימות בין עמודות והסטטוס מתעדכן אוטומטית בשרת!"

### 6. **נגישות**
"כל הכפתורים עם aria-labels, תמיכה ב-RTL מלאה, וניווט מקלדת - כולם יכולים להשתמש!"

### 7. **ארכיטקטורה נקייה**
"הפרויקט מחולק לשכבות ברורות: Core, Features, Services, Guards, Interceptors - קל לתחזוקה והרחבה"

---

## 📊 סטטיסטיקה

- **Components**: 15+
- **Services**: 6 (Auth, Teams, Projects, Tasks, Comments, Toast)
- **Models**: 5 (User, Team, Project, Task, Comment)
- **Routes**: 8
- **Guards**: 1 (Auth)
- **Interceptors**: 1 (Auth + Error Handling)
- **שורות קוד**: ~3000+
- **זמן פיתוח**: מספר שבועות

---

## 🎓 מה למדתי בפרויקט

1. **Angular 20** - Signals API, Standalone Components
2. **Material Angular** - Dialogs, Forms, Drag & Drop
3. **State Management** - Signals במקום NgRx
4. **HTTP Interceptors** - טיפול בשגיאות גלובלי
5. **Auth Guards** - הגנה על Routes
6. **JWT Authentication** - התחברות מאובטחת
7. **REST API** - עבודה עם Backend
8. **TypeScript** - Types, Interfaces, Models
9. **RxJS** - Observables, Operators
10. **UX Design** - Loading, Empty, Error states

---

## 🔮 הרחבות עתידיות

- [ ] WebSocket להתראות בזמן אמת
- [ ] Pagination למשימות רבות
- [ ] סינון וחיפוש משימות
- [ ] העלאת קבצים
- [ ] התראות במייל
- [ ] מצב כהה (Dark Mode)
- [ ] סטטיסטיקות ודוחות
- [ ] אפליקציית Mobile

---

## 📞 יצירת קשר

**טליה רוט**  
📧 Email: [your-email]  
💼 GitHub: [your-github]  

---

## 🙏 תודות

תודה למנחים ולחברים בסמינר על התמיכה והעזרה!

**Wolf Tasks** - כי כל צוות צריך כלים טובים! 🐺✨
