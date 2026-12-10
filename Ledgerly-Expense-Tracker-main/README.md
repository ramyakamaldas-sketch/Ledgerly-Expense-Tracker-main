# Ledgerly

Ledgerly is a full-stack personal finance tracker that provides real-time visibility into income, expenses, and savings. It focuses on clean UI, fast interaction, and meaningful financial insights.

---

## 🚀 Core Features

* Secure authentication using JWT
* Track income and expenses in real time
* Dashboard with balance, savings rate, and trends
* Daily, weekly, and monthly filtering
* Category-wise expense breakdown
* Responsive and minimal UI

---

## 🧩 Architecture

Ledgerly follows a modular MERN architecture:

* **Frontend**: React (Vite), optimized with hooks (`useMemo`, `useCallback`)
* **Backend**: Express.js with controllers, routes, and middleware
* **Database**: MongoDB using Mongoose
* **Authentication**: Stateless JWT-based system

---

## 🛠 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JSON Web Tokens (JWT)

---

## 📊 Key Functionalities

### Financial Analytics

* Calculates total balance, income, and expenses
* Computes savings rate and spending trends

### Transaction Management

* Unified handling of income and expense data
* Sorted and filtered efficiently

### Security

* JWT-based authentication
* Protected API routes
* Environment-based configuration

---

## ⚙️ Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/royaniket8787/ledgerly.git
cd ledgerly
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file inside `backend/`:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create `.env` file inside `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:4000/api
```

Run frontend:

```bash
npm run dev
```

---

## 🔐 Security

* Sensitive data stored in environment variables
* `.env` files excluded using `.gitignore`
* No secrets exposed in frontend

---

## 📈 Future Improvements

* Charts and data visualization
* Budget alerts and notifications
* Export data (PDF/CSV)
* Deployment (Vercel + Render)

---

## 👨‍💻 Author

Aniket Roy
