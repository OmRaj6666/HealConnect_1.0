# HEALCONNECT [![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://Dipanita45.github.io/HEALCONNECT)

---

## 🩺 About

**HEALCONNECT** is a smart health monitoring system designed to help hospitals manage patient health parameters remotely.  
Our goal is to enable doctors to access patient data anytime, anywhere — enabling faster and better treatment decisions.

---

## 🚀 Features

- 🔐 Secure Firebase Authentication  
- 🗄️ Cloud Firestore for real-time data storage  
- 🧑‍⚕️ Patient health parameter tracking and monitoring  
- 📅 Appointment booking system  
- 📸 Image uploads for health records  
- 🛠️ Reactive forms using `react-hook-form`  

---

## 🛠 Tech Stack

- **Frontend**: React.js with Vite  
- **Backend Services**: Firebase Authentication & Firestore  
- **Forms**: React Hook Form  
- **Styling**: CSS / SCSS  

---

## ⚙️ Getting Started

### ✅ Prerequisites

- Node.js (version 14 or higher)
- Firebase project (setup on [Firebase Console](https://console.firebase.google.com))

---

### 🔧 Installation Steps

```bash
# Clone the repository
git clone :
cd HEALCONNECT

# Install dependencies
npm install

# Copy environment variable template and fill in your values
cp .env.example .env.local

# For the Arduino kit, copy the secrets template and fill in your credentials
cp HealthConnect_Kit_Arduino_Code/secrets.h.example HealthConnect_Kit_Arduino_Code/secrets.h

# Start the development server
npm run dev --turbopack
```

> **Note:** Never commit `.env.local` or `HealthConnect_Kit_Arduino_Code/secrets.h` (both are gitignored). Server-side secrets (`GEMINI_API_KEY`, `BLYNK_AUTH_TOKEN`) must never use the `NEXT_PUBLIC_` prefix.
---


Production URL: https://healconnect-mocha.vercel.app
Deployment URL: https://healconnect-3rycl12ag-omraj6666s-projects.vercel.app

### 🤝 Contributing

We welcome contributions from everyone! Please read our [Contributing Guidelines](contributing.md) to get started.

---___________________________________________
