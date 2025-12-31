# Firebase Setup Guide

## Current Status: ✅ READY TO CONNECT

Your property admin panel is fully configured for Firebase integration. Follow these steps to complete the setup:

## 🔥 Firebase Project Setup

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select existing project
3. Enable Google Analytics (optional)
4. Wait for project creation

### Step 2: Enable Authentication
1. In Firebase Console, go to **Authentication**
2. Click **Get started**
3. Go to **Sign-in method** tab
4. Enable **Email/Password** provider
5. Click **Save**

### Step 3: Create Firestore Database
1. Go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode** (recommended)
4. Select your preferred location
5. Click **Done**

### Step 4: Get Configuration Keys
1. Go to **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. Click **Web app** icon (`</>`) or select existing app
4. Register your app with name: "Property Admin Panel"
5. Copy the configuration object

### Step 5: Update Environment Variables
1. Open `.env.local` file in your project
2. Replace the placeholder values with your actual Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Step 6: Create Admin User
1. Go to **Authentication > Users** in Firebase Console
2. Click **Add user**
3. Email: `quickrundeveloper@gmail.com`
4. Password: `123456`
5. Click **Add user**

## 🚀 Testing the Integration

### 1. Start Development Server
```bash
npm run dev
```

### 2. Test Login
1. Open `http://localhost:3000`
2. You'll be redirected to login page
3. Use credentials: `quickrundeveloper@gmail.com` / `123456`
4. Should redirect to admin dashboard

### 3. Verify Data Storage
1. After login, check Firebase Console
2. Go to **Firestore Database**
3. You should see collections:
   - `users` - User profiles
   - `loginSessions` - Login history

## 📊 What's Already Implemented

✅ **Complete Authentication System**
- Login/logout with Firebase Auth
- Automatic user profile creation
- Session management with cookies

✅ **User Tracking & Analytics**
- User profile storage in Firestore
- Login session logging with:
  - IP address tracking
  - Device information
  - Login timestamps
  - Login count tracking

✅ **Admin Panel Features**
- Dashboard with user stats
- Users management page
- Login history viewer
- Property management (ready)

✅ **Security & Protection**
- Middleware route protection
- Automatic redirects
- Error handling
- Demo mode fallback

## 🔧 Firestore Collections Structure

### Users Collection (`users`)
```javascript
{
  uid: "user_id",
  email: "user@example.com",
  displayName: "User Name",
  role: "admin|user|manager",
  createdAt: timestamp,
  updatedAt: timestamp,
  lastLogin: timestamp,
  loginCount: number,
  isActive: boolean,
  profilePicture: "url",
  phone: "phone_number",
  address: "address"
}
```

### Login Sessions Collection (`loginSessions`)
```javascript
{
  uid: "user_id",
  email: "user@example.com",
  loginTime: timestamp,
  ipAddress: "192.168.1.1",
  userAgent: "browser_info",
  deviceInfo: "device_type",
  location: "location_info"
}
```

## 🎯 Next Steps After Setup

1. **Test the complete flow**
2. **Add more users** through Firebase Console
3. **Customize user roles** as needed
4. **Add property data** to complete the system
5. **Deploy to production** when ready

## 🆘 Troubleshooting

### Common Issues:
1. **"Firebase not configured"** - Check `.env.local` file
2. **Login fails** - Verify user exists in Firebase Auth
3. **Data not saving** - Check Firestore rules and permissions
4. **Redirect issues** - Clear browser cookies and try again

### Demo Mode:
If Firebase is not configured, the app runs in demo mode with:
- Email: `admin@property.com`
- Password: `admin123`

---

**Status**: Ready for production use! 🎉