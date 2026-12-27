# MediConnect — MERN Doctor Appointment Booking System

A pink pastel, responsive MERN application based on the supplied MediConnect project reference. It follows the reference workflow: patient registration/login, approved-doctor browsing, appointment requests with document upload, doctor appointment decisions, notifications, doctor applications and admin approval, and appointment history.

## Technology
- Frontend: React 18 + Vite, Axios, Lucide icons, responsive custom CSS
- Backend: Node.js + Express REST API
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt password hashing + role-based middleware
- Uploads: Multer (PDF/JPG/PNG/DOC/DOCX, max 5 MB)

## Requirements
- Node.js 18+ and npm
- MongoDB Community running locally, or a MongoDB Atlas connection string
- VS Code (recommended)

## 1. Extract and open
Extract `MediConnect-Pink-MERN.zip`, open the `mediconnect` folder in VS Code.

## 2. Configure the backend
Open terminal 1:
```bash
cd server
npm install
```
Copy `.env.example` to `.env` (Windows PowerShell: `Copy-Item .env.example .env`) and check the values:
```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/mediconnect
JWT_SECRET=change_this_to_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Make sure MongoDB is running. Then seed demo accounts:
```bash
npm run seed
```
Start the API:
```bash
npm run dev
```
Expected API: `http://localhost:8000/api/health` → `{ "status": "ok", "app": "MediConnect API" }`.

## 3. Start the frontend
Open terminal 2 in VS Code:
```bash
cd client
npm install
npm run dev
```
Open the URL Vite prints, normally `http://localhost:5173`.

## Demo login accounts
The seed script creates these accounts (demo only; change passwords for any real deployment):

| Role | Email | Password |
|---|---|---|
| Admin | admin@mediconnect.test | Admin123! |
| Patient | patient@mediconnect.test | Patient123! |
| Doctor | doctor@mediconnect.test | Doctor123! |

Patients can also create a new account from the Register page. To test doctor approval, log in as a patient, use **Apply as doctor**, then log in as admin and approve the application. Once approved, that account is changed to the doctor role. Sign out and sign in again to refresh the role in the browser. The seeded doctor is already approved for immediate booking tests.

## Main workflows
### Patient
1. Register or log in.
2. Open **Find a doctor** and search/filter approved doctors.
3. Select **Book now**, choose a future date/time, add a reason and optionally upload a medical document.
4. Follow status changes under **My appointments** and notifications.
5. Cancel a pending/approved appointment if needed.

### Doctor
1. Log in with the seeded doctor account, or use an approved doctor application.
2. Open **Appointments** to review requests.
3. Approve or reject pending requests; mark approved visits completed and add a visit summary.
4. Update personal contact details under profile.

### Admin
1. Log in with the admin account.
2. Review **Doctor approvals**, approve/reject applications.
3. Monitor all appointments and registered users.
4. Approved applications promote the applicant's user account to the doctor role.

## Project structure
```text
mediconnect/
├── client/
│   ├── index.html
│   ├── package.json
│   └── src/ (main.jsx, style.css)
├── server/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/ (User.js, Doctor.js, Appointment.js)
│   ├── routes/api.js
│   ├── uploads/
│   ├── index.js
│   ├── seed.js
│   └── .env.example
└── README.md
```

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/doctors`, `POST /api/doctors/apply`, `GET/PUT /api/doctors/mine`
- `POST /api/appointments`, `GET /api/appointments/mine`, `PATCH /api/appointments/:id/status`
- `GET/PATCH/DELETE /api/notifications...`
- Admin: `GET /api/admin/overview`, `/users`, `/doctors`, `/appointments`, `PATCH /api/admin/doctors/:id`

## Important notes
- This is an educational project/demo, not a certified clinical system. Do not upload real patient records or use it for emergency care.
- Email/SMS delivery is not configured; in-app notifications are implemented. Add a verified email/SMS provider and credentials before enabling external reminders.
- File uploads are stored locally in `server/uploads`; use private object storage, access-controlled downloads, malware scanning and retention rules before production.
- For production, configure HTTPS, a strong secret, rate limiting, audit logs, backups, stricter validation, privacy consent, and applicable healthcare/data-protection compliance.
- The reference PDF's workflow and core entities are preserved. Pink visual styling, role dashboards, appointment cancellation, profile editing, visit summary, demo seed accounts and responsive layout are additional enhancements.
