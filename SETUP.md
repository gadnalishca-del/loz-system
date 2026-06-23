# 🚀 הוראות התקנה — טיימס גדנע

## שלב 1 — התקן Node.js
הורד מ: https://nodejs.org (בחר LTS)
לאחר ההתקנה פתח Terminal ב-VSCode (תפריט Terminal → New Terminal)

## שלב 2 — התקן Firebase CLI
```
npm install -g firebase-tools
```

## שלב 3 — התחבר ל-Firebase
```
firebase login
```
יפתח דפדפן — התחבר עם חשבון Google שלך

## שלב 4 — אתחל את הפרויקט
בתוך תיקיית loz-system הרץ:
```
firebase init hosting
```
שאלות:
- Use an existing project → בחר: times-gadna
- Public directory: . (נקודה בלבד!)
- Configure as single-page app: N (לא)
- Overwrite index.html: N (לא!)

## שלב 5 — פרסם את האתר
```
firebase deploy
```

האתר שלך יהיה זמין בכתובת:
https://times-gadna.web.app

---

## 🔑 יצירת המשתמש הראשון (מנהל)

לאחר פרסום האתר, כנס ל-Firebase Console:
1. Authentication → Add user
2. הכנס מייל וסיסמה
3. העתק את ה-UID של המשתמש שנוצר
4. כנס ל-Firestore Database → Add document
   - Collection: users
   - Document ID: (ה-UID שהעתקת)
   - שדות:
     - name: "שם שלך"
     - email: "המייל שלך"
     - role: "admin"
     - roleName: ""
     - createdAt: (תאריך היום)

---

## 📱 עדכון האתר בעתיד
כל פעם שתשנה קוד ב-VSCode, פשוט הרץ:
```
firebase deploy
```
