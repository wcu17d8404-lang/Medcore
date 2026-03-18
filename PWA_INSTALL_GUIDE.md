# 📱 MedCore PWA — Install Guide
## Get the app on your phone in 5 minutes (no App Store needed!)

---

## 📁 Your Files
You need these 3 files in the SAME folder:
```
📁 medcore/
   ├── index.html               ← Main entry point
   ├── hospital-admin-app.jsx   ← The app
   ├── manifest.json            ← App icon & name
   └── sw.js                    ← Offline support
```

---

## 🌐 STEP 1 — Host It Online (Free)

You MUST host it online to install it as a PWA.
**Netlify Drop is the easiest — takes 1 minute:**

1. Go to **https://app.netlify.com/drop** on your computer
2. Drag your entire **medcore** folder onto the page
3. Wait ~30 seconds
4. You get a URL like: `https://medcore-abc123.netlify.app` ✅

> **Alternative:** Use https://vercel.com or https://tiiny.host

---

## 📲 STEP 2 — Install on Android

1. Open **Chrome** on your Android phone
2. Go to your Netlify URL
3. Wait for the **"Install MedCore"** banner at the bottom
4. Tap **"Install"** → **"Add to Home Screen"**
5. Done! 🎉 MedCore icon appears on your home screen

**If banner doesn't appear automatically:**
1. Tap the **⋮ three dots** menu (top right in Chrome)
2. Tap **"Add to Home Screen"** or **"Install App"**
3. Tap **"Install"**

---

## 📲 STEP 3 — Install on iPhone

1. Open **Safari** on your iPhone (must be Safari, not Chrome)
2. Go to your Netlify URL
3. Tap the **Share button** (box with arrow pointing up ↑)
4. Scroll down and tap **"Add to Home Screen"**
5. Tap **"Add"** (top right)
6. Done! 🎉 MedCore icon appears on your home screen

---

## ✅ What You Get After Installing

| Feature | Details |
|---|---|
| 📱 Home screen icon | Looks just like a real app |
| 🖥️ Full screen | No browser bar — pure app experience |
| 📵 Works offline | App loads even without internet |
| 💾 Data saved | All your data stays on device |
| 🔔 Notifications | Ready for future alerts |
| 🔄 Auto updates | Updates silently in background |

---

## 🌍 Share With Your Team

Once hosted on Netlify, just share the URL with your team.
Everyone opens it in their browser and installs it the same way.

**All using Supabase?** Everyone sees the same live data instantly.
**No Supabase?** Each person has their own local data.

---

## 🔒 Login Credentials

| | |
|---|---|
| **Username** | `admin` |
| **Password** | `admin123` |

> Change your password in **User Management** after first login!

---

## 🆘 Troubleshooting

**"Install" option not showing on Android?**
- Make sure you're using Chrome (not Firefox or Samsung Browser)
- The site must be on HTTPS (Netlify gives you this automatically)

**App not loading on iPhone?**
- Must use Safari (not Chrome) to install PWA on iOS
- Make sure you're on iOS 11.3 or newer

**Data not saving?**
- Check you're not in Private/Incognito mode
- Private mode blocks localStorage

---

*MedCore Hospital Management System — PWA v1.0.0*
