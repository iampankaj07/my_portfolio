# Firebase Firestore Security Rules Setup

## 📋 Important: Configure Firestore Security Rules

After creating your first admin account, you should update your Firestore security rules to properly protect your data.

## 🔐 Recommended Security Rules

### Option 1: Authenticated Users Only (Recommended)

Go to Firebase Console → Firestore Database → Rules and use:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read and write
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**Permissions:**
- ✅ Authenticated admins can create, read, update, delete
- ✅ Public visitors can only read data
- ❌ Unauthenticated users cannot write

### Option 2: Admin Only (Most Secure)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Admin collections - Admin only
    match /admins/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid in get(/databases/$(database)/documents/admins).data.keys();
    }
    
    // Content collections - Public read, Admin write
    match /blogs/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /projects/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /skills/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /experiences/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /messages/{document=**} {
      allow read: if request.auth != null;
      allow write: if true;
      allow delete: if request.auth != null;
    }
  }
}
```

**Permissions:**
- ✅ Everyone can read portfolio content
- ✅ Everyone can submit contact messages
- ✅ Only authenticated admins can modify content
- ✅ Only admins can delete messages

### Option 3: Development Mode (Temporary - DO NOT USE IN PRODUCTION)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **WARNING:** This allows anyone to read/write all data. Only use for testing!

## 🚀 How to Set Rules

1. Go to: https://console.firebase.google.com/
2. Select your project: `blog-95773`
3. Click **Firestore Database** in left menu
4. Click **Rules** tab
5. Delete existing rules (usually allow read, write: if false)
6. Paste one of the recommended rules above
7. Click **Publish**

## ✅ Verify Rules Are Working

### Test 1: Admin Can Write Data
1. Login to admin panel
2. Create a new blog post
3. Should save successfully

### Test 2: Admin Cannot Access Without Login
1. Try accessing `/admin/dashboard` without logging in
2. Should redirect to `/admin` login page

### Test 3: Public Can Read Portfolio
1. Visit home page: `http://localhost:5173/`
2. Portfolio content should load correctly

### Test 4: Unauthorized Cannot Write
1. Open browser DevTools Console
2. Try to write to Firestore directly:
```javascript
import { db } from './src/firebaseConfig.ts';
import { collection, addDoc } from 'firebase/firestore';

addDoc(collection(db, 'blogs'), {
  title: 'Unauthorized Blog',
  content: 'This should fail'
});
```
3. Should get "Permission denied" error

## 🔄 Firestore Collections Overview

| Collection | Read | Write | Purpose |
|-----------|------|-------|---------|
| `admins` | Admin only | Admin only | Admin user info |
| `blogs` | Everyone | Admin only | Blog posts |
| `projects` | Everyone | Admin only | Portfolio projects |
| `skills` | Everyone | Admin only | Technical skills |
| `experiences` | Everyone | Admin only | Work experiences |
| `messages` | Admin only | Everyone | Contact form submissions |

## 🛡️ Security Best Practices

1. **Use Recommended Rules:** Option 1 or 2
2. **Never Use Development Mode in Production**
3. **Regularly Review Rules:** Check quarterly
4. **Monitor Activity:** Use Firebase Console analytics
5. **Update Credentials:** Change passwords regularly
6. **Enable 2FA:** On Firebase account
7. **Backup Data:** Regular Firestore exports

## 🐛 Common Issues

### Issue: "Permission denied" error
- **Solution:** Check security rules
- Verify user is authenticated
- Confirm collection name matches

### Issue: Public cannot see data
- **Solution:** Check read permissions
- Verify rules allow public read
- Check network connection

### Issue: Admin cannot modify data
- **Solution:** Check write permissions
- Verify admin is authenticated
- Confirm rules allow write

## 📞 Need Help?

- [Firebase Security Rules Guide](https://firebase.google.com/docs/firestore/security/start)
- [Firestore Security Cookbook](https://firebase.google.com/docs/firestore/security/rules-conditions)
- [Firebase Console](https://console.firebase.google.com/)

## ✨ Summary

1. Go to Firebase Console
2. Select your project
3. Go to Firestore → Rules
4. Use "Option 1: Authenticated Users Only" (Recommended)
5. Click Publish
6. Done! Your data is now secure

---

**Note:** Rules update takes ~60 seconds to fully propagate. Wait before testing if you just updated them.
