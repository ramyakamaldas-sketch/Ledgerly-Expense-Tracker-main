<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=28&pause=1000&center=true&vCenter=true&width=600&lines=Ledgerly+%F0%9F%92%B0;Full-Stack+Finance+Tracker;Built+with+the+MERN+Stack" alt="Ledgerly" />

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

![Last commit](https://img.shields.io/github/last-commit/YOUR_USERNAME/Ledgerly-Expense-Tracker)
![Repo size](https://img.shields.io/github/repo-size/YOUR_USERNAME/Ledgerly-Expense-Tracker)

</div>

Ledgerly is a full-stack personal finance tracker that provides real-time visibility into income, expenses, and savings. It focuses on a clean UI, fast interaction, and meaningful financial insights.

## 🚀 Core Features

- Secure authentication using JWT
- Track income and expenses in real time
- Dashboard with balance, savings rate, and trends
- Daily, weekly, and monthly filtering
- Category-wise expense breakdown
- Responsive and minimal UI

## 🧩 Architecture

```mermaid
flowchart LR
    A[React + Vite] -->|Axios + JWT| B[Express API]
    B -->|Mongoose| C[(MongoDB)]
```

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React (Vite), Tailwind CSS, Axios, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JSON Web Tokens (JWT) |

## ⚙️ Local Setup

<details>
<summary><b>1. Clone the repository</b></summary>

```bash
git clone https://github.com/YOUR_USERNAME/Ledgerly-Expense-Tracker.git
cd Ledgerly-Expense-Tracker
```
</details>

<details>
<summary><b>2. Backend setup</b></summary>

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

```bash
npm run dev
```
</details>

<details>
<summary><b>3. Frontend setup</b></summary>

```bash
cd ../frontend
npm install
```

Create a `.env` file inside `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

```bash
npm run dev
```
</details>

## 🔐 Security

- JWT-based authentication and protected API routes
- Sensitive data stored in environment variables
- `.env` files excluded using `.gitignore`

## 📈 Future Improvements

- [ ] Charts and data visualization
- [ ] Budget alerts and notifications
- [ ] Export data (PDF/CSV)
- [ ] Deployment (Vercel + Render)

## 👨‍💻 Credits

Original author: **Ramya Kamal Das** ([original repository](https://github.com/ramyakamaldas-sketch/Ledgerly-Expense-Tracker-main/tree/main))
