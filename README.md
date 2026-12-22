<div align="center">

<br />

# 📅 QalamFlow

### _Design your study plan in five minutes_

<br />

![React](https://img.shields.io/badge/React-19-00A35B?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-00A35B?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-00A35B?style=flat-square&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-0B0F0D?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-0B0F0D?style=flat-square&logo=mongodb&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-Deployed-00A35B?style=flat-square&logo=netlify&logoColor=white)

<br />

> A weekly study planner for students. Choose your subjects, put them in the week,
> and print the plan or save it as a PDF. **It started as my final project at Technigo**
> and now runs on its own domain in English and Russian.

<br />

🌐 **Live demo →** [qalamflow.com](https://qalamflow.com/)

<br />

![QalamFlow start page](docs/images/qalamflow.jpg)

<br />

</div>

---

## ✨ Features

- **📅 Weekly planner** — subjects and time slots for the whole week
- **📄 PDF export** — print the plan or save it, portrait or landscape
- **🔐 Sign-in** — email and password, or Google
- **💾 Saved plans** — your weeks are kept in your account
- **🌍 Two languages** — English and Russian
- **🛡️ Protected API** — only the author can change a review, with limits on sign-in and forms
- **🤖 AI planner (in the API)** — asks about your goals and suggests a week; the screen for it is hidden for now
- **🌙 Dark and light mode** — the choice is saved in the browser
- **💬 Feedback page** — reviews with emoji reactions, shown at once
- **🗳️ Suggestions** — ideas reach the team by Telegram and email
- **👤 Custom avatar** — upload your own picture
- **📱 Responsive** — from 320 to 1600 px

---

## 🧰 Tools & Tech Stack

| Layer             | Tools                                             |
| ----------------- | ------------------------------------------------- |
| **Frontend**      | React 19, TypeScript, Vite 7, React Router 7      |
| **Styling**       | CSS Modules                                       |
| **PDF**           | Browser print to PDF                              |
| **Languages**     | `i18next`, `react-i18next`                        |
| **UI & Icons**    | Lucide React, `react-icons`, `emoji-picker-react` |
| **Backend**       | Node.js, Express 5                                |
| **Database**      | MongoDB with Mongoose                             |
| **Sign-in**       | JWT, bcryptjs, Google OAuth                       |
| **Notifications** | Telegram Bot API, Nodemailer                      |
| **AI / LLM**      | Claude (`@anthropic-ai/sdk`)                      |
| **Tests**         | Vitest, Node test runner, Supertest               |
| **CI**            | GitHub Actions: lint, types, tests, build         |

---

## 📁 Project Structure

```
qalamflow/
├── frontend/src/
│   ├── pages/          # Home, workspace, feedback, login, register
│   ├── components/     # Navigation, footer, avatar, buttons
│   ├── context/        # Auth, avatar and theme
│   ├── hooks/
│   └── api/            # Typed fetch client
├── backend/
│   ├── app.js          # Express app
│   ├── server.js       # Database connection and start
│   ├── test/           # API tests
│   ├── controllers/    # Auth, feedback, suggestions, plans, AI
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API routes
│   ├── middleware/     # JWT checks
│   └── services/       # Telegram and email
└── netlify.toml
```

---

## 🚀 Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/KausarShangareeva/qalamflow.git
cd qalamflow
```

**2. Install dependencies**

```bash
# Frontend
cd frontend && npm install

# Backend, in a second terminal
cd backend && npm install
```

**3. Configure environment variables**

`backend/.env`

```env
MONGO_URI=mongodb://localhost:27017/qalamflow
JWT_SECRET=a-long-random-string
PORT=5000

# Optional: notifications about new suggestions
TELEGRAM_BOT_TOKEN=your-bot-token
TELEGRAM_CHAT_ID=your-chat-id
GMAIL_USER=your-gmail-address
GMAIL_APP_PASSWORD=your-app-password

# Optional: AI planner
ANTHROPIC_API_KEY=your-claude-key
```

`frontend/.env`

```env
VITE_GOOGLE_CLIENT_ID=your-google-client-id
```

**4. Run both servers**

```bash
# Terminal 1: backend, http://localhost:5000
cd backend && npm run dev

# Terminal 2: frontend, http://localhost:3000
cd frontend && npm run dev
```

Open **http://localhost:3000**

**5. Run the tests**

```bash
cd frontend && npm run lint && npm run typecheck && npm test
cd backend && npm test
```

---

## 📄 Pages

| Route                 | Description     |
| --------------------- | --------------- |
| `/`                   | Home            |
| `/workspace`          | Weekly planner  |
| `/feedback`           | Student reviews |
| `/suggest-project`    | Send an idea    |
| `/login`, `/register` | Email or Google |

---

## ⚡ Lighthouse Scores

| Metric         | Score |
| -------------- | ----- |
| Performance    | 98    |
| Accessibility  | 95    |
| Best Practices | 96    |
| SEO            | 100   |

_Measured in production, in an incognito window._

---

<div align="center">

<br />

Discipline is freedom 📅

</div>
