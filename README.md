<div align="center">
  <br />
  <div>
    <img src="https://img.shields.io/badge/-Next.js-black?style=for-the-badge&logoColor=white&logo=next.js&color=black"/>
    <img src="https://img.shields.io/badge/-Better%20Auth-black?style=for-the-badge&logoColor=white&logo=betterauth&color=black"/>
    <img src="https://img.shields.io/badge/-Shadcn-black?style=for-the-badge&logoColor=white&logo=shadcnui&color=black"/>
    <img src="https://img.shields.io/badge/-Inngest-black?style=for-the-badge&logoColor=white&logo=inngest&color=black"/>
    <br/>
    <img src="https://img.shields.io/badge/-MongoDB-black?style=for-the-badge&logoColor=white&logo=mongodb&color=00A35C"/>
    <img src="https://img.shields.io/badge/-TailwindCSS-black?style=for-the-badge&logoColor=white&logo=tailwindcss&color=38B2AC"/>
    <img src="https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logoColor=white&logo=typescript&color=3178C6"/>
  </div>
  <br />
  <h3 align="center">Stockly — Alerts, Charts, AI Insights</h3>
  
  <br />
  <img src="./public/assets/images/dashboard-preview.png" alt="Stockly Dashboard Preview" width="100%" />
</div>

## ✨ Introduction

Stockly is an AI-powered modern stock market app built with Next.js, Shadcn, Better Auth, and Inngest. Track real-time prices, set personalized alerts, explore company insights, and manage watchlists. Event-driven workflows power automated alerts, AI-driven daily digests, earnings notifications, and sentiment analysis.

## ⚙️ Tech Stack

- **Better Auth** for robust authentication.
- **Finnhub** for real-time financial market data.
- **Inngest** for event-driven background jobs (like daily news digests).
- **MongoDB** for a flexible, high-performance NoSQL database.
- **Nodemailer** for sending email alerts and notifications.
- **Next.js** for full-stack framework capabilities.
- **Shadcn** & **TailwindCSS** for UI components.

## 🔋 Features

👉 **Stock Dashboard**: Track real-time stock prices with interactive line and candlestick charts.
👉 **Powerful Search**: Quickly find the best stocks with an intelligent search system.
👉 **Watchlist & Alerts**: Create a personalized watchlist and receive instant email notifications.
👉 **Company Insights**: Explore detailed financial data such as PE ratio, EPS, revenue, recent news, filings, analyst ratings, and sentiment scores.
👉 **Real-Time Workflows**: Powered by **Inngest**, automate event-driven processes like price updates and alert scheduling.
👉 **AI-Powered Alerts**: Generate personalized market summaries using Gemini models.

## 🤸 Quick Start

Follow these steps to set up the project locally on your machine.

**Installation**
```bash
npm install
```

**Set Up Environment Variables**
Create a new file named `.env.local` in the root of your project and add the following content:
```env
NODE_ENV='development'
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# FINNHUB
NEXT_PUBLIC_FINNHUB_API_KEY=
FINNHUB_BASE_URL=https://finnhub.io/api/v1

# MONGODB
MONGODB_URI=

# BETTER AUTH
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

# GEMINI
GEMINI_API_KEY=

# NODEMAILER
NODEMAILER_EMAIL=
NODEMAILER_PASSWORD=
```

**Running the Project**
```bash
npm run dev
npx inngest-cli@latest dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the project.
