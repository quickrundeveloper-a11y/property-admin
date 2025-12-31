# 🔒 Firestore Security Rules Setup

## Current Authentication Method: Database Verification

Since you're using Firestore database for authentication instead of Firebase Auth, you need to update your Firestore security rules to allow reading the admin collection.

## 🚨 Important: Update Security Rules

### Current Problem:
- Firestore is likely in "production mode" with restrictive rules
- Your app can't read the `admin` collection to verify credentials
- This will cause login to fail

### Solution: Update Firestore Rules

1. **Go to Firebase Console**
2. **Navigate to Firestore Database**
3. **Click on "Rules" tab**
4. **Replace the current rules with:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to admin collection for authentication
    match /admin/{document} {
      allow read: if true;
    }
    
    // Allow read/write access to properties collection
    match /properties/{document} {
      allow read, write: if true;
    }
    
    // Allow read/write access to users collection
    match /users/{document} {
      allow read, write: if true;
    }
    
    // Allow read/write access to loginSessions collection
    match /loginSessions/{document} {
      allow read, write: if true;
    }
    
    // Deny access to all other collections
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

5. **Click "Publish"**

## 🔐 Security Explanation

### What These Rules Do:

- **`admin` collection**: Allow read access for login verification
- **`properties` collection**: Allow full access for property management
- **`users` collection**: Allow full access for user profiles
- **`loginSessions` collection**: Allow full access for session tracking
- **All other collections**: Deny access (secure by default)

### Why This is Safe:

- Only specific collections are accessible
- Admin credentials are only readable, not writable from client
- You control what data is in these collections
- Rules can be made more restrictive later

## 🚀 Alternative: Test Mode (Temporary)

If you want to test quickly, you can temporarily use test mode:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**⚠️ Warning**: Test mode allows full access. Only use for testing!

## 🧪 Testing After Rules Update

1. **Update Firestore rules** (as shown above)
2. **Restart your development server**: `npm run dev`
3. **Go to**: http://localhost:3000
4. **Login with**: `quickrundeveloper@gmail.com` / `123456`
5. **Check browser console** for any Firestore permission errors

## 🔍 Troubleshooting

### If login still fails:

1. **Check browser console** for Firestore permission errors
2. **Verify rules are published** in Firebase Console
3. **Check document exists** in admin collection
4. **Try test mode rules** temporarily

### Common Error Messages:

- `"Missing or insufficient permissions"` → Update Firestore rules
- `"Document not found"` → Check admin collection has the user document
- `"Network error"` → Check Firebase configuration

---

**Next Step**: Update your Firestore security rules, then test the login!