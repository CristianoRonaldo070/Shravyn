# 🟢 SHRAVYN | Secured Network

Welcome to the **Shravyn Secured Network**, a fully-functional, hacker-themed cross-platform ecosystem consisting of an Android application and a distribution landing page.

![Shravyn App Banner](./public/favicon.png)

## 🌐 Overview
Shravyn is an end-to-end encrypted chat application designed with a sleek, terminal-inspired aesthetic. It bypasses traditional app stores by using this high-performance React (Vite) landing page for direct APK distribution. 

Users can visit the deployed Vercel site, download the native Android APK directly to their devices, and instantly connect to the secure Supabase backend to communicate with other nodes (users) on the network.

## ✨ Core Features
- **Hacker Aesthetic:** A complete terminal UI with neon green and dark themes across both the website and the mobile app.
- **Direct Distribution:** The Android APK is hosted directly in the `public` folder of this website, allowing for immediate download and installation without Google Play restrictions.
- **End-to-End Realtime Chat:** Built with Supabase Realtime WebSockets for instantaneous, secure messaging.
- **Unique Aliases:** Users claim unique usernames ("nodes") to identify themselves on the network.
- **Push Notifications:** Fully integrated background push notifications ensure users never miss an incoming transmission, even when the app is closed.

## 🛠️ Technology Stack
### The Website (This Repository)
- **Framework:** React + Vite
- **Styling:** Vanilla CSS (Matrix Falling Rain aesthetic)
- **Deployment:** Vercel
- **Assets:** Hosts the compiled `Shravyn_v1.0.apk`

### The Mobile App (Shravyn APK)
- **Framework:** React Native / Expo
- **Backend/Database:** Supabase (PostgreSQL + Auth + Realtime)
- **Push Notifications:** Expo Push Server
- **Icons:** `lucide-react-native`

## 🚀 How to Access the Network
1. Visit the deployed Vercel link.
2. Click the **[ DOWNLOAD APK ]** button.
3. Install the APK on your Android device (ensure "Install from unknown sources" is enabled).
4. Register a new node, claim your alias, and start pinging other users!

---
*Initiating secure connection...*
