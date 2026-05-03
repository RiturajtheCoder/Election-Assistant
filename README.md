# 🗳️ West Bengal Legislative Assembly Election 2026 – AI Election Assistant

## 🌟 Project Overview
The **West Bengal Election Assistant 2026** is a mission-critical, high-fidelity civic-tech platform designed to empower voters in West Bengal. Built on real government data and powered by intelligent decision logic, it serves as a comprehensive bridge between complex election data and citizen participation.

### 🎯 Problem Statement
Voters often face information overload or lack of transparency regarding candidates' backgrounds, registration processes, and safety protocols. This assistant simplifies the entire electoral journey—from pre-registration eligibility to real-time candidate transparency and result tracking.

---

## 📊 Data Sources (Integrations)
The system uses structured datasets and simulated API responses based on:
- **Election Commission of India (ECI):** Official voter turnout and schedule data.
- **MyNeta / ADR:** Candidate financial transparency, criminal records, and educational backgrounds.
- **CEO West Bengal:** District-wise constituency mapping and voter registration workflows.
- **cVIGIL:** Integration of reporting protocols for model code of conduct violations.

---

## 🚀 Key Features

### 1. Smart AI Assistant
- Personalized voter guidance based on age, district, and registration status.
- Intelligent document checklist generation.
- Eligibility detection (Under 18, Senior Citizen, PwD).

### 2. Constituency Intelligence System
- Searchable database of all **294 constituencies**.
- Complete candidate tables showing **Assets**, **Liabilities**, and **Criminal Records**.
- Dynamic **Risk Scores** based on financial and judicial data.

### 3. District-wise Dashboard
- Real-time voter turnout analytics for all **21 districts**.
- Safety alerts and re-polling notifications (e.g., South 24 Parganas).
- Key candidate highlights per district.

### 4. Safety & Awareness Module
- Voter rights education (NOTA, Secrecy, Tendered votes).
- cVIGIL reporting guide for code of conduct violations.
- Emergency helplines (ECI 1950, Police 100/112).

### 5. Election Timeline
- Phase-wise breakdown (Phase 1: April 23 | Phase 2: April 29).
- Live countdown to result counting (May 4, 08:00 AM).

---

## 🛠️ Tech Stack
- **Frontend:** React.js (Vite)
- **Styling:** Tailwind CSS (Glassmorphism & Dark Mode)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Logic:** Custom Decision-Based AI (Simulated Gemini Integration)
- **Database:** Firebase / Firestore (Ready for production)

---

## ⚙️ Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file for Google Maps and Firebase configuration.

4. **Run Locally:**
   ```bash
   npm run dev
   ```

---

## 🔮 Future Improvements
- **Multilingual Support:** Full expansion of Bengali (বাংলা) language support using Google Translate API.
- **Polling Booth Locator:** Live Google Maps integration for GPS-based nearest booth finding.
- **Candidate Comparison:** Side-by-side comparison tool for swing constituencies.
- **Voter Dashboard:** Personalized login via Firebase to track registration status.

---
*Disclaimer: This platform is a civic education tool. For official results and instructions, always refer to the Election Commission of India.*
