# Project Report: ActiveTrack — Personal Fitness Activity Platform

**Submitted By:** `[Your Name]`  
**Roll Number / ID:** `[Your Roll Number]`  
**Course / Subject:** Full Stack Development (FSD)  
**Date:** December 2026  

---

## 1. Abstract / Project Objective

**ActiveTrack** is an original full-stack fitness activity management web application inspired by modern fitness platforms like Strava. Rather than copying an existing platform or overwhelming everyday users with advanced telemetry, ActiveTrack provides a clean, responsive, and accessible workspace to log workouts, browse a personalized activity feed, and monitor beginner-friendly performance analytics.

The project demonstrates a complete end-to-end **MERN stack** architecture (**MongoDB**, **Express.js**, **React.js**, **Node.js**) styled with **Tailwind CSS**, using **Axios** for RESTful JSON communication and **Mongoose** for schema validation and database persistence.

---

## 2. Proposed System Enhancements & Additional Features

### Core Proposed Enhancements
1. **Personalized Activity Feed**
   - Displays each logged activity in a clean, scannable card showing title, sport category, distance, duration, pace, date, and optional location.
   - Provides direct **View Details**, **Edit**, and **Delete** controls on every activity card.
2. **Beginner-Friendly Performance Dashboard**
   - Converts raw workout logs into clear metrics using JavaScript `reduce()`, `filter()`, and `map()`: **Total Activities**, **Total Distance**, **Average Pace**, **Total Duration**, a **7-day Weekly Activity** visual bar summary, **Activity by Sport** breakdown, and **Recent Activities**.
3. **Dynamic Activity Data Handling (CRUD)**
   - Full Create, Read, Update, and Delete workflow persisted in MongoDB (`activetrack.activities` collection), with lifted shared React state in `App.jsx` so **Home**, **Activities**, and **Dashboard** update immediately without full page reloads.

### Additional Domain-Specific Features Implemented
4. **Real-Time Search, Sport Filtering & Sorting**
   - Search activities dynamically by title, filter by sport (`All`, `Running`, `Cycling`, `Walking`, `Hiking`), and sort by **Newest first**, **Oldest first**, **Distance: High to Low**, or **Distance: Low to High**.
5. **Weekly Distance Goal & Status Tracking**
   - Interactive weekly target (in km, persisted in `localStorage`) with a visual progress bar and automatic status badge (**Getting Started**, **On Track**, **Goal Reached**).
6. **Notifications & Live System Health Status**
   - Auto-dismissing success notifications (`"Activity added successfully."`, `"Activity updated successfully."`, `"Activity deleted successfully."`), safe error banners with retry support, delete confirmation modal, and a live **API & MongoDB Connected** / **API Offline** indicator in the footer backed by `GET /api/health`.

---

## 3. Technologies Used

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Markup & Accessibility** | HTML5 Semantic Elements | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<form>`, `<button>`, ARIA attributes |
| **Frontend Library** | React.js (Vite) | Component-based UI, `useState`, `useEffect`, lifted state, controlled forms |
| **Routing** | React Router DOM | Client-side navigation (`/`, `/activities`, `/activities/:id`, `/add-activity`, `/edit-activity/:id`, `/dashboard`) |
| **Styling** | Tailwind CSS | Responsive mobile-first design (`sm:`, `md:`, `lg:`), consistent typography and spacing |
| **HTTP Client** | Axios | Asynchronous JSON requests (`GET`, `POST`, `PUT`, `DELETE`) with `async/await` |
| **Backend Runtime** | Node.js & Express.js | REST API routing, CORS, JSON parsing, centralized error handling |
| **Database & ODM** | MongoDB & Mongoose | Document persistence in `activities` collection with schema validation |

---

## 4. System Architecture & Data Flow

```text
User Interaction (Browser)
  ↓
React Page & Reusable Component (Home / Activities / Add / Edit / Details / Dashboard)
  ↓  Event Handler (onClick / onChange / onSubmit) + Client-Side Validation
Axios Service (frontend/src/services/api.js)
  ↓  HTTP JSON Request (/api/activities via Vite Proxy)
Express.js REST API (backend/routes/activityRoutes.js)
  ↓
Mongoose ODM Validation & Queries (backend/models/Activity.js)
  ↓
MongoDB Database (activetrack → activities collection)
  ↓
JSON Response → Lifted React State (App.jsx) → Dynamic UI Re-render
```

---

## 5. Folder & File Structure

### Frontend (`frontend/src/`)
- **Pages (`pages/`):**
  - `Home.jsx` — Welcome hero, quick statistics, recent activities, and navigation links
  - `Activities.jsx` — Search, sport filter, sort controls, activity feed, and delete confirmation
  - `ActivityDetails.jsx` — Single-activity breakdown fetched by ID (`useParams` + `useEffect`)
  - `AddActivity.jsx` — Create activity flow (`POST /api/activities`)
  - `EditActivity.jsx` — Update activity flow (`PUT /api/activities/:id`)
  - `Dashboard.jsx` — Beginner-friendly analytics, weekly goal tracker, 7-day bars, sport breakdown
- **Reusable Components (`components/`):**
  - `Navbar.jsx`, `Footer.jsx`, `ActivityCard.jsx`, `ActivityList.jsx`, `ActivityForm.jsx`, `SearchBar.jsx`, `ActivityFilter.jsx`, `PerformanceCard.jsx`, `LoadingState.jsx`, `ErrorMessage.jsx`, `SuccessMessage.jsx`, `EmptyState.jsx`, `ConfirmDelete.jsx`
- **Services & Utilities:**
  - `services/api.js` (Axios instance, API methods, friendly error mapper)
  - `utils/activityHelpers.js` (filtering, sorting, dashboard `map`/`filter`/`reduce` stats, form validation)

### Backend (`backend/`)
- `server.js` — Express app setup, CORS, JSON middleware, `/api/health`, `404` & `500` handlers, MongoDB connection
- `models/Activity.js` — Mongoose schema & validation rules for `activities` collection
- `routes/activityRoutes.js` — Full REST CRUD routes (`GET`, `POST`, `PUT`, `DELETE`)
- `seed.js` — Sample workout seeder script (`npm run seed`)
- `.env.example` / `.env` — Environment configuration (`PORT`, `MONGODB_URI`, `CLIENT_ORIGIN`)

---

## 6. REST API Endpoints

| Method | Endpoint | Purpose | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Check Express API & MongoDB connection | `200`, `503` |
| `GET` | `/api/activities` | Fetch all activities (supports `?sport=` & `?search=`) | `200`, `500` |
| `GET` | `/api/activities/:id` | Fetch a single activity by MongoDB ObjectId | `200`, `400`, `404` |
| `POST` | `/api/activities` | Validate and create a new activity | `201`, `400`, `500` |
| `PUT` | `/api/activities/:id` | Validate and update an existing activity | `200`, `400`, `404` |
| `DELETE` | `/api/activities/:id` | Delete an activity by ID | `200`, `400`, `404` |

---

## 7. MongoDB Data Model (`activities` Collection)

```json
{
  "title": "Morning Run",
  "sport": "Running",
  "distance": 8.2,
  "duration": 42,
  "pace": 5.12,
  "date": "2026-12-09",
  "location": "Bangalore"
}
```

| Field | Type | Validation Rules |
| :--- | :--- | :--- |
| `title` | `String` | Required, trimmed, 2–100 characters |
| `sport` | `String` | Required, enum: `Running`, `Cycling`, `Walking`, `Hiking` |
| `distance` | `Number` | Required, positive finite number (`> 0`) |
| `duration` | `Number` | Required, positive finite number (`> 0`) |
| `pace` | `Number` | Required, positive finite number (`> 0`) |
| `date` | `String` | Required, valid calendar date in `YYYY-MM-DD` format |
| `location` | `String` | Optional, max 100 chars, safe characters (`/^[a-zA-Z0-9\s,.'-]+$/`) |

---

## 8. Testing & Verification Results

| Test Case | Action Performed | Expected Result | Status |
| :--- | :--- | :--- | :--- |
| **API Health** | `GET /api/health` | `200 OK` with `"database": "connected"` | Pass |
| **Create (POST)** | Submit valid Add Activity form | `201 Created`, saved in MongoDB, UI updates & shows success message | Pass |
| **Form Validation** | Submit empty title / negative distance | Blocked on client; inline error messages shown (`400` if sent to API) | Pass |
| **Read & Details** | Visit `/activities` and `/activities/:id` | `200 OK`, cards & details rendered dynamically | Pass |
| **Search & Filter** | Search `"Morning"` + filter `"Running"` | Dynamically displays matching activities; `"No activities found."` if none | Pass |
| **Sorting** | Switch sort options | Reorders list by date or distance immediately | Pass |
| **Update (PUT)** | Edit activity title/distance | `200 OK`, MongoDB document & React state updated | Pass |
| **Delete (DELETE)** | Click Delete → confirm modal | `200 OK`, removed from MongoDB & UI, `"Activity deleted successfully."` | Pass |
| **Dashboard Analytics** | Add/edit/delete activities | Total activities, distance, pace, duration, & weekly goal update | Pass |
| **Error Handling** | Request invalid ObjectId / unknown route | Clean `400` / `404` JSON message without stack traces | Pass |

---

## 9. Output Screenshots (Checklist for Submission)

> Replace each placeholder below with your captured screenshot before exporting to Word/PDF.

1. **Figure 1: Home Page & Live API Status**  
   `[Insert Screenshot of http://localhost:5173/]`

2. **Figure 2: Personalized Activity Feed (Search, Sport Filter & Sort)**  
   `[Insert Screenshot of http://localhost:5173/activities]`

3. **Figure 3: Add Activity Form & Client-Side Validation**  
   `[Insert Screenshot of http://localhost:5173/add-activity showing validation or success banner]`

4. **Figure 4: Activity Details & Delete Confirmation Modal**  
   `[Insert Screenshot of http://localhost:5173/activities/:id and ConfirmDelete dialog]`

5. **Figure 5: Beginner-Friendly Performance Dashboard & Weekly Goal Tracker**  
   `[Insert Screenshot of http://localhost:5173/dashboard]`

6. **Figure 6: Mobile Responsive Layout (375px Viewport & Mobile Menu)**  
   `[Insert Screenshot using Browser DevTools Mobile View]`

7. **Figure 7: Backend REST API & MongoDB Verification (`mongosh`)**  
   `[Insert Screenshot of mongosh db.activities.find() and PowerShell/Network tab]`

---

## 10. Quick Viva Preparation Questions

- **Why did you lift state to `App.jsx`?**  
  So **Home**, **Activities**, and **Dashboard** share the same `activities` state and update immediately after any Create, Update, or Delete operation without extra state libraries.
- **How do frontend and backend communicate?**  
  React triggers Axios requests (`src/services/api.js`) to `/api/activities`, Vite proxies requests to Express (`localhost:5000`), Mongoose validates and updates MongoDB, and JSON responses update React state.
- **How is validation handled?**  
  Both on the client (`validateActivityForm` in `activityHelpers.js`) to prevent invalid requests, and on the server (`Activity.js` Mongoose schema + `activityRoutes.js`) to enforce data integrity.
- **How is error handling kept user-friendly?**  
  Backend middleware hides internal stack traces and returns clean JSON messages (`400`/`404`/`500`), while Axios (`getFriendlyErrorMessage`) maps network errors to `"Server is unavailable. Please try again."`.

---

## 11. Conclusion

ActiveTrack successfully implements a complete, modular full-stack web application with React, Tailwind CSS, Express.js, and MongoDB. All proposed enhancements—personalized activity feed, beginner-friendly performance dashboard, and dynamic CRUD operations—along with search, filtering, sorting, weekly goal tracking, notifications, and API health monitoring work smoothly together.
