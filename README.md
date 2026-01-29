# 🐺 Wolf Tasks - מערכת ניהול משימות צוותית

> **מטלת פיתוח Angular 20** - מערכת ניהול משימות מתקדמת בדומה ל-ClickUp  
> **פותח על ידי:** טליה רוט  
> **תאריך:** ינואר 2026

![Angular](https://img.shields.io/badge/Angular-20.3-DD0031?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)
![Material](https://img.shields.io/badge/Material-20.2-757575?style=flat-square&logo=material-design)

---

## 📋 תוכן עניינים

- [תיאור הפרויקט](#תיאור-הפרויקט)
- [דרישות המטלה](#דרישות-המטלה)
- [טכנולוגיות](#טכנולוגיות)
- [ארכיטקטורה](#ארכיטקטורה)
- [תכונות עיקריות](#תכונות-עיקריות)
- [מסכי המערכת](#מסכי-המערכת)
- [התקנה והרצה](#התקנה-והרצה)
- [API Integration](#api-integration)
- [מבנה הפרויקט](#מבנה-הפרויקט)
- [תכונות מתקדמות](#תכונות-מתקדמות)

---

## 🎯 תיאור הפרויקט

**Wolf Tasks** היא מערכת ניהול משימות צוותית מתקדמת המאפשרת:
- עבודה משותפת בצוותים
- ניהול פרויקטים מרובים לכל צוות
- ניהול משימות עם לוח Kanban אינטראקטיבי
- הקצאת משימות למשתמשים ספציפיים
- מערכת תגובות על משימות
- אימות מאובטח עם JWT

המערכת פותחה כחלק ממטלת פיתוח ב-**Angular 20** ועובדת מול שרת Node.js המבוסס על Express ו-SQLite.

---

## 📝 דרישות המטלה

### מסכים נדרשים (4)

#### ✅ 1. מסך התחברות/הרשמה
- מסך Login מלא עם ולידציה
- מסך Register עם בדיקות אבטחה
- קבלת JWT Token
- שמירה ב-localStorage

#### ✅ 2. מסך צוותים
- הצגת כל הצוותים של המשתמש
- יצירת צוות חדש
- הוספת חברים לצוות (מרשימת משתמשים)
- ספירת חברים בכל צוות

#### ✅ 3. מסך פרויקטים
- הצגת פרויקטים לפי צוות
- יצירת פרויקט חדש
- סינון לפי צוות
- ניווט לדף משימות

#### ✅ 4. מסך משימות (Task Board)
- לוח Kanban עם Drag & Drop
- 3 עמודות: לביצוע → בתהליך → הושלם
- הוספה, עריכה ומחיקה של משימות
- הקצאת משתמשים למשימות
- מערכת תגובות

### API Endpoints מיושמים (14/14)

| Endpoint | Method | תיאור |
|----------|--------|-------|
| `/health` | GET | בדיקת חיים של השרת |
| `/api/auth/register` | POST | רישום משתמש חדש |
| `/api/auth/login` | POST | התחברות למערכת |
| `/api/teams` | GET | קבלת רשימת צוותים |
| `/api/teams` | POST | יצירת צוות חדש |
| `/api/teams/:teamId/members` | POST | הוספת חבר לצוות |
| `/api/projects` | GET | קבלת רשימת פרויקטים |
| `/api/projects` | POST | יצירת פרויקט חדש |
| `/api/tasks` | GET | קבלת רשימת משימות |
| `/api/tasks` | POST | יצירת משימה חדשה |
| `/api/tasks/:id` | PATCH | עדכון משימה |
| `/api/tasks/:id` | DELETE | מחיקת משימה |
| `/api/comments` | GET | קבלת תגובות למשימה |
| `/api/comments` | POST | הוספת תגובה |

---

## 🚀 טכנולוגיות

### Frontend Stack

```json
{
  "framework": "Angular 20.3.0",
  "language": "TypeScript 5.9.2",
  "ui": "Angular Material 20.2.14",
  "state": "Signals API (Angular 20)",
  "routing": "@angular/router 20.3.0",
  "http": "HttpClient",
  "animations": "@angular/animations 20.3.16",
  "dragDrop": "@angular/cdk/drag-drop"
}
```

### תכונות Angular 20 בשימוש

✅ **Standalone Components** - כל הקומפוננטות עצמאיות ללא NgModules  
✅ **Signals API** - ניהול state מודרני ויעיל  
✅ **inject()** - Dependency Injection פונקציונלי  
✅ **Control Flow Syntax** - `@if`, `@for`, `@switch`  
✅ **Angular Material 20** - UI Components מעודכנים  
✅ **Functional Guards** - שמירה פונקציונלית על routes  

---

## 🏗️ ארכיטקטורה

### מבנה תיקיות

```
src/app/
├── core/                          # ליבת המערכת
│   ├── services/                  # שירותים
│   │   ├── auth.ts               # אימות והרשאות
│   │   ├── teams.ts              # ניהול צוותים
│   │   ├── projects.ts           # ניהול פרויקטים
│   │   ├── tasks.ts              # ניהול משימות
│   │   ├── comments.ts           # מערכת תגובות
│   │   ├── users.service.ts      # ניהול משתמשים
│   │   └── toast.service.ts      # הודעות Toast
│   ├── models/                    # הגדרות טיפוסים
│   │   ├── team.model.ts
│   │   ├── project.model.ts
│   │   ├── task.model.ts
│   │   ├── comment.model.ts
│   │   └── user.model.ts
│   ├── guards/                    # שמירה על routes
│   │   └── auth-guard.ts
│   ├── interceptors/              # HTTP Interceptors
│   │   └── auth.interceptor.ts
│   └── state/                     # ניהול state גלובלי
│       ├── auth.state.ts
│       └── index.ts
│
├── features/                      # תכונות המערכת
│   ├── auth/                     # התחברות והרשמה
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/                 # דף הבית
│   │   └── dashboard/
│   ├── teams/                     # ניהול צוותים
│   │   ├── teams-list/
│   │   ├── create-team-dialog/
│   │   └── add-member-dialog/
│   ├── projects/                  # ניהול פרויקטים
│   │   ├── projects-list/
│   │   └── create-project/
│   └── tasks/                     # ניהול משימות
│       ├── task-board/
│       ├── create-task-dialog/
│       └── edit-task-dialog/
│
├── app.routes.ts                  # הגדרות routing
├── app.config.ts                  # הגדרות אפליקציה
└── app.ts                         # קומפוננטת שורש
```

### זרימת נתונים

```
User Action
    ↓
Component (Signal)
    ↓
Service (HttpClient)
    ↓
Interceptor (Add JWT Token)
    ↓
API Server (Node.js)
    ↓
Database (SQLite)
    ↓
Response
    ↓
Service (Observable)
    ↓
Component (Update Signal)
    ↓
UI Update (Automatic)
```

---

## ✨ תכונות עיקריות

### 1. מערכת אימות מאובטחת
- JWT Token Authentication
- Automatic token refresh
- Protected routes עם Auth Guard
- Auto-redirect on 401 errors
- Secure localStorage handling

### 2. ניהול צוותים מתקדם
- יצירת צוותים ללא הגבלה
- הוספת חברים מרשימת משתמשים
- בחירת תפקידים (Member/Admin)
- ספירה אוטומטית של חברים
- מעבר מהיר לפרויקטים

### 3. ניהול פרויקטים
- פרויקטים מרובים לכל צוות
- תיאור מפורט לכל פרויקט
- סטטוס מעקב (active/completed)
- ניווט מהיר למשימות

### 4. לוח משימות Kanban
- **Drag & Drop** - גרירה חופשית בין עמודות
- **3 סטטוסים**: TODO, IN PROGRESS, DONE
- **עדיפויות**: Low, Normal, High עם צבעים
- **תאריכי יעד** - Date picker אינטגרלי
- **הקצאת משתמשים** - בחירה מרשימה
- **מערכת תגובות** - דיונים על כל משימה

### 5. חוויית משתמש (UX)
- **Loading States** - Spinners בכל פעולה
- **Empty States** - הודעות מסבירות
- **Error Handling** - טיפול מקיף בשגיאות
- **Toast Notifications** - משוב מיידי על פעולות
- **Responsive Design** - מתאים לכל גודל מסך
- **RTL Support** - תמיכה מלאה בעברית

---

## 🖥️ מסכי המערכת

### 1. מסך Login
```
┌─────────────────────────────────┐
│     🐺 Wolf Tasks               │
│                                 │
│     ברוכים הבאים!              │
│   התחבר לחשבון שלך וצא למשימות │
│                                 │
│   📧 Email: ____________        │
│   🔒 Password: ________         │
│                                 │
│   [    התחבר    ]              │
│   אין לך חשבון? הירשם           │
└─────────────────────────────────┘
```

**תכונות:**
- ולידציה בזמן אמת
- הצגת שגיאות ברורה
- Link להרשמה
- Auto-focus על שדה ראשון

### 2. Dashboard (דף הבית)
```
┌─────────────────────────────────┐
│  שלום, [שם משתמש]!        [יציאה]│
│                                 │
│  📊 הצוותים שלי                 │
│  יש לך [X] צוותים              │
│                                 │
│  [➕ צוות חדש]  [📋 הצוותים שלי]│
└─────────────────────────────────┘
```

**תכונות:**
- ברכה מותאמת אישית
- סטטיסטיקות מהירות
- כפתורי פעולה מהירים
- Gradient background מעוצב

### 3. רשימת צוותים
```
┌─────────────────────────────────┐
│  הצוותים שלי        [➕ צוות חדש]│
├─────────────────────────────────┤
│  📁 צוות פיתוח                  │
│     👥 5 חברים                   │
│     [👁 צפה] [➕ הוסף חבר]       │
├─────────────────────────────────┤
│  📁 צוות עיצוב                  │
│     👥 3 חברים                   │
│     [👁 צפה] [➕ הוסף חבר]       │
└─────────────────────────────────┘
```

**תכונות:**
- כרטיסים מעוצבים
- מונה חברים
- הוספת חבר עם dropdown
- ניווט מהיר לפרויקטים

### 4. לוח משימות Kanban
```
┌──────────┬──────────┬──────────┐
│ לביצוע   │ בתהליך    │ הושלם    │
│   (5)    │   (3)    │   (12)   │
├──────────┼──────────┼──────────┤
│ 📋 Task 1│ 📋 Task 4│ ✅ Task 7│
│ 🔴 High  │ 🟡 Normal│ 🟢 Low   │
│ 👤 אלי   │ 👤 דני   │ 👤 רונית │
│ [✏][🗑] │ [✏][🗑] │ [✏][🗑] │
└──────────┴──────────┴──────────┘
   ↕ Drag & Drop ↕
```

**תכונות:**
- Drag & Drop בין עמודות
- עדיפויות עם צבעים
- שם המשתמש המוקצה
- כפתורי עריכה ומחיקה
- מונה משימות בכל עמודה

---

## 📦 התקנה והרצה

### דרישות מקדימות

```bash
Node.js 18+
Angular CLI 20+
npm 9+
```

### שלב 1: הורדת הפרויקט

```bash
# Clone הפרויקט
git clone [repository-url]

# כניסה לתיקייה
cd wolf-tasks-client
```

### שלב 2: התקנת Dependencies

```bash
npm install
```

### שלב 3: הפעלת השרת Backend

```bash
# כניסה לתיקיית השרת
cd ../WolfTasksServer

# התקנה (פעם ראשונה)
npm install

# הרצה
npm start
# השרת ירוץ על http://localhost:3000
```

### שלב 4: הרצת Client

```bash
# חזרה לתיקיית הקליינט
cd ../wolf-tasks-client

# הרצה
npm start
# יפתח אוטומטית ב-http://localhost:4200
```

### נתוני התחברות לבדיקה

```
Email: alice@example.com
Password: Password1!

או:
Email: bob@example.com  
Password: Password1!
```

---

## 🔌 API Integration

### הוספת JWT Token אוטומטית

```typescript
// auth.interceptor.ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('authToken');
  
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }
  
  return next(req);
};
```

### טיפול בשגיאות

```typescript
// Error handling in services
this.http.get<Task[]>('/api/tasks').pipe(
  catchError(error => {
    if (error.status === 401) {
      // Redirect to login
      this.router.navigate(['/login']);
    }
    return throwError(() => error);
  })
);
```

### שימוש ב-Services

```typescript
// Component usage
export class TaskBoardComponent {
  private tasksService = inject(TasksService);
  
  tasks = signal<Task[]>([]);
  
  loadTasks() {
    this.tasksService.getTasks(projectId).subscribe({
      next: (tasks) => this.tasks.set(tasks),
      error: (error) => console.error(error)
    });
  }
}
```

---

## 🎨 תכונות מתקדמות

### 1. Signals for State Management

```typescript
// auth.state.ts
export const currentUser = signal<User | null>(null);
export const isAuthenticated = computed(() => !!currentUser());
export const authToken = signal<string | null>(null);

// Usage
if (isAuthenticated()) {
  console.log('User:', currentUser()?.name);
}
```

### 2. Drag & Drop Implementation

```typescript
// task-board.ts
onTaskDrop(event: CdkDragDrop<Task[]>, targetStatus: string) {
  if (event.previousContainer === event.container) {
    moveItemInArray(
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );
  } else {
    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );
    
    const task = event.container.data[event.currentIndex];
    this.updateTaskStatus(task.id, targetStatus);
  }
}
```

### 3. Toast Notifications

```typescript
// toast.service.ts
@Injectable({ providedIn: 'root' })
export class ToastService {
  private snackBar = inject(MatSnackBar);

  success(message: string) {
    this.snackBar.open(message, 'סגור', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }
}
```

### 4. Reactive Forms with Validation

```typescript
// create-task-dialog.ts
this.taskForm = this.fb.group({
  title: ['', [Validators.required, Validators.minLength(3)]],
  description: [''],
  status: ['todo', Validators.required],
  priority: ['normal'],
  dueDate: [null],
  assigneeId: [null]
});
```

---

## 🔒 אבטחה

### JWT Token Management
- Token נשמר ב-localStorage
- נוסף אוטומטית לכל בקשה HTTP
- בדיקה בכל route עם Auth Guard
- ניקוי אוטומטי ב-logout

### Route Protection
```typescript
// app.routes.ts
export const routes: Routes = [
  { path: 'login', component: Login },
  { 
    path: 'dashboard', 
    component: Dashboard,
    canActivate: [authGuard] 
  },
  // ... all protected routes
];
```

### Error Handling
- 401 → Redirect to login
- 403 → Access denied message
- 404 → Not found page
- 500 → Server error notification

---

## 📱 Responsive Design

המערכת מותאמת למסכים:
- 🖥️ Desktop (1920px+)
- 💻 Laptop (1366px - 1920px)
- 📱 Tablet (768px - 1366px)
- 📱 Mobile (320px - 768px)

```css
/* Responsive breakpoints */
@media (max-width: 1366px) { /* Laptop */ }
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 480px) { /* Mobile */ }
```

---

## ♿ נגישות (Accessibility)

- ✅ aria-labels על כל הכפתורים
- ✅ תמיכה מלאה ב-RTL
- ✅ Keyboard navigation
- ✅ Screen reader friendly
- ✅ Color contrast (WCAG AA)
- ✅ Focus indicators

---

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run e2e tests
npm run e2e

# Test coverage
npm run test:coverage
```

---

## 📊 Performance

### Optimization Techniques
- ✅ Lazy loading של routes
- ✅ OnPush change detection
- ✅ Pure pipes
- ✅ TrackBy functions
- ✅ Debounce על חיפוש
- ✅ Virtual scrolling (עבור רשימות ארוכות)

### Bundle Size
```
main.js:     302.24 kB
styles.css:    9.72 kB
polyfills.js: 95 bytes
Total:       312.05 kB
```

---

## 🚀 Build & Deploy

### Development Build
```bash
npm run build
```

### Production Build
```bash
ng build --configuration production
```

### Deploy to Server
```bash
# Build for production
ng build --configuration production

# Files will be in dist/wolf-tasks-client/browser
# Upload to your hosting provider
```

---

## 🐛 Known Issues & Solutions

### Issue: Cannot find module '@angular/animations'
**Solution:**
```bash
npm install @angular/animations@20 --save
```

### Issue: CORS errors
**Solution:** השרת כבר מוגדר עם CORS, וודא שהשרת רץ על port 3000

### Issue: Token expired
**Solution:** המערכת תעביר אוטומטית ל-login

---

## 📚 למידה נוספת

### Angular 20 Resources
- [Angular Official Docs](https://angular.dev)
- [Angular Material](https://material.angular.io)
- [Signals Guide](https://angular.dev/guide/signals)
- [Standalone Components](https://angular.dev/guide/components)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 👨‍💻 מידע על המפתח

**שם:** טליה רוט  
**מטלה:** מטלת פיתוח Angular 20  
**תאריך:** ינואר 2026

---

## 📄 License

This project is part of an academic assignment and is for educational purposes only.

---

## 🙏 תודות

תודה למורה על הנחיה מקצועית ועל השרת המעולה!

---

**🎉 הפרויקט מוכן להגשה ועובד בהצלחה!**

