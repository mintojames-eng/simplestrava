# ActiveTrack — Personal Fitness Activity Platform

ActiveTrack is an original full-stack fitness tracking web application built with React, Tailwind CSS, Node.js, Express.js, and MongoDB. It provides a clean, accessible interface for logging workouts, browsing a personalized activity feed, and monitoring beginner-friendly performance metrics.

---

## 1. Project Objective

The objective of ActiveTrack is to demonstrate a complete, end-to-end full-stack JavaScript web architecture (MERN stack) that separates presentation, API routing, data validation, and persistent storage while remaining simple, modular, and beginner-friendly.

---

## 2. Proposed Enhancements

1. **Personalized Activity Feed** — Searchable, filterable, and sortable feed displaying each activity's title, sport type, distance, duration, pace, date, and location.
2. **Beginner-Friendly Performance Dashboard** — Clear overview cards (Total Activities, Total Distance, Average Pace, Total Duration), a 7-day weekly activity bar summary, sport breakdown, and recent sessions computed using JavaScript `map()`, `filter()`, and `reduce()`.
3. **Dynamic Activity Data Handling (CRUD)** — Full Create, Read, Update, and Delete workflow backed by MongoDB and Mongoose, with client-side validation, loading states, error handling, empty states, and delete confirmation.

---

## 3. Technologies Used

- **Frontend:** HTML5 semantic elements, React.js (Vite), React Router DOM, Tailwind CSS, Axios, Lucide React icons
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB, Mongoose ODM

---

## 4. Frontend Structure

```text
frontend/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── components/
    │   ├── ActivityCard.jsx
    │   ├── ActivityFilter.jsx
    │   ├── ActivityForm.jsx
    │   ├── ActivityList.jsx
    │   ├── ConfirmDelete.jsx
    │   ├── EmptyState.jsx
    │   ├── ErrorMessage.jsx
    │   ├── Footer.jsx
    │   ├── LoadingState.jsx
    │   ├── Navbar.jsx
    │   ├── PerformanceCard.jsx
    │   ├── SearchBar.jsx
    │   └── SuccessMessage.jsx
    ├── pages/
    │   ├── Activities.jsx
    │   ├── ActivityDetails.jsx
    │   ├── AddActivity.jsx
    │   ├── Dashboard.jsx
    │   ├── EditActivity.jsx
    │   └── Home.jsx
    ├── services/
    │   └── api.js
    ├── utils/
    │   └── activityHelpers.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

---

## 5. Backend Structure

```text
backend/
├── models/
│   └── Activity.js
├── routes/
│   └── activityRoutes.js
├── .env
├── .env.example
├── package.json
├── seed.js
└── server.js
```

---

## 6. REST API Endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/activities` | Get all activities (supports `?sport=Running` and `?search=...`) | `200` |
| `GET` | `/api/activities/:id` | Get a single activity by ID | `200` |
| `POST` | `/api/activities` | Create a new activity | `201` |
| `PUT` | `/api/activities/:id` | Update an existing activity | `200` |
| `DELETE` | `/api/activities/:id` | Delete an activity | `200` |
| `GET` | `/api/health` | Check API and MongoDB connection status | `200` |

Error status codes returned cleanly as JSON (`{ "message": "..." }`):
- `400` — Invalid activity ID format or validation error
- `404` — Activity or endpoint not found
- `500` — Unexpected server error (no stack traces exposed)

---

## 7. MongoDB Data Model

Activities are stored in the `activities` collection using the following Mongoose schema (`backend/models/Activity.js`):

```json
{
  "title": "Morning Run",
  "sport": "Running",
  "distance": 8.2,
  "duration": 42,
  "pace": 5.42,
  "date": "2026-12-09",
  "location": "Bangalore"
}
```

- `title` (`String`, required, 2–100 chars)
- `sport` (`String`, required, enum: `Running`, `Cycling`, `Walking`, `Hiking`)
- `distance` (`Number`, required, positive number in km)
- `duration` (`Number`, required, positive number in minutes)
- `pace` (`Number`, required, positive number in min/km)
- `date` (`String`, required, `YYYY-MM-DD`)
- `location` (`String`, optional)

---

## 8. CRUD Workflow

- **Create:** Users fill out the **Add Activity** form (`/add-activity`). Client-side validation verifies required fields, positive numeric values, and valid dates before sending `POST /api/activities`.
- **Read:** **Home**, **Activities**, **Activity Details**, and **Dashboard** fetch live records via `GET /api/activities` or `GET /api/activities/:id`.
- **Update:** Clicking **Edit** navigates to `/edit-activity/:id`, loads the record, and saves updates via `PUT /api/activities/:id`.
- **Delete:** Clicking **Delete** opens a confirmation modal. Confirming sends `DELETE /api/activities/:id` and updates React state immediately.

---

## 9. How Frontend Communicates with Backend

```text
React Component (Pages / Forms)
  ↓
Axios Service (frontend/src/services/api.js)
  ↓  HTTP JSON (/api/activities) via Vite proxy or VITE_API_URL
Express.js REST API (backend/routes/activityRoutes.js)
  ↓
Mongoose ODM (backend/models/Activity.js)
  ↓
MongoDB ("activities" collection)
  ↓
JSON Response → React State → Responsive UI Update
```

---

## 10. How to Run Frontend and Backend Locally

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or a MongoDB connection URI)

### 1. Configure and Run the Backend

```bash
cd backend
npm install
```

Review `backend/.env` (created from `backend/.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/activetrack
CLIENT_ORIGIN=http://localhost:5173
```

Optional — populate sample activities:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000/api/activities`.

### 2. Run the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies `/api` requests automatically to `http://localhost:5000`.
