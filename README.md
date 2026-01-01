# 🏥 SilentCare — Privacy-First AI Health Companion

![SilentCare Banner](https://via.placeholder.com/800x200?text=SilentCare)

**SilentCare** is a privacy-first, on-device AI system that detects early signs of stress, sleep disruption, and behavioral drift by analyzing **daily phone usage patterns**. No camera, no microphone, no wearables, no cloud storage — just actionable insights for mental wellbeing.

---

## 🌟 Features

- **Behavioral Drift Detection**
  - Tracks typing speed, screen time, app usage, and night-time activity
  - Computes a **Health Drift Score (0–100)** to reflect mental wellbeing trends  

- **Privacy-First**
  - Fully on-device computation
  - No personal content, messages, or sensitive data collected
  - Optional Firebase integration for trend tracking (cloud only for demo)  

- **AI-Powered Insights**
  - Gemini + Genkit generate **personalized recommendations**
  - Detects trends over multiple days
  - Provides predictive tips for upcoming days  

- **Interactive Dashboard**
  - Multi-day line charts for typing speed, screen time, and night usage
  - Color-coded Health Drift Score:
    - 🟢 0–30 → Normal  
    - 🟡 31–60 → Mild Stress  
    - 🔴 61–100 → High Risk  
  - Personalized action tips & gamified mini-challenges  

- **Gamified Habit Formation**
  - Daily mini-challenges to reduce night phone usage or improve sleep  
  - Motivational tips to encourage healthy behavior  

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| AI / Logic | Gemini AI, Genkit |
| Frontend | NextJS + TypeScript + Tailwind CSS |
| Backend / Storage | Optional Firebase Firestore |
| Development | Node.js, React, Android Studio (optional mobile demo) |

---

## ⚡ How It Works

1. **Data Collection**
   - Tracks daily typing speed, screen time, app usage, and night usage
   - Stores baseline locally (or optionally in Firebase)  

2. **AI Processing**
   - Health Drift Score calculated using behavioral trends
   - Gemini AI + Genkit generate:
     - Personalized recommendations  
     - Multi-day trends analysis  
     - Predictive future scores  

3. **Dashboard / Visualization**
   - Displays current score with color code
   - Shows actionable tips and challenges
   - Graphs trends over the last 7 days  

---

## 🎯 Use Case / Impact

- Early detection of **stress, burnout, and sleep issues**
- Encourages **healthy phone usage and sleep habits**
- Useful for students, remote workers, and anyone seeking **self-care tools**
- Fully **privacy-compliant and ethical AI design**  

---

## 📈 Demo / Testing

1. **Simulated User Data**
   - 7-day mock dataset to test Health Drift calculations and trends  

2. **Live Dashboard**
   - Dynamic score updates based on simulated behavior  

3. **Gamified Interactions**
   - Mini-challenges react to daily trends  

4. **Optional Firebase Integration**
   - Stores daily scores and trends for multi-day visualization  

---

## 💡 Future Enhancements

- Mobile app integration (Android/iOS)
- Customizable AI insights per user preference
- Community challenges or social sharing features
- Advanced predictive models for long-term wellbeing tracking

---

## 🚀 How to Run

1. Clone this repo:  
```bash
git clone https://github.com/yourusername/SilentCare.git
cd SilentCare
Install dependencies:

npm install


Run development server:

npm run dev
📄 Privacy & Ethics

SilentCare runs fully on-device. No camera, microphone, location, or personal messages are collected. All data is optional and anonymized.

🏆 Hackathon Readiness

Beginner-friendly yet advanced enough to impress judges

Combines AI innovation, real-world impact, and visual clarity

Ready for demo, video presentation, and Devpost submission
