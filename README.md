# Clinic Queue Management System

A multi-role clinic queue management frontend built with **Next.js**. It consumes the Clinic Queue Management API to provide role-based dashboards for Admins, Patients, Doctors, and Receptionists.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **CSS** (custom design system with blue/white theme)

## Features

### Authentication
- Email/password login with JWT
- Role-based redirect (admin, patient, doctor, receptionist)
- Protected routes with auth guards

### Admin
- **Dashboard** – Clinic info (name, code, user/appointment/queue counts)
- **Users** – Create receptionist, doctor, or patient; view all clinic users

### Patient
- **Dashboard** – Quick links to all patient actions
- **Book Appointment** – Pick a date and time slot
- **My Appointments** – View all appointments with token & status
- **Appointment Details** – View prescription and medical report
- **My Prescriptions** – List all prescriptions with medicines
- **My Reports** – List all medical reports

### Doctor
- **Today's Queue** – View patients in today's queue
- **Add Prescription** – Add medicines (dynamic rows) and notes for an appointment
- **Add Report** – Add diagnosis, test recommended, and remarks

### Receptionist
- **Queue** – View daily queue by date, update status (waiting → in-progress/skipped → done)
- **TV Display** – Simple token + patient name display for clinic screens

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to the login page.

## API Configuration

The API base URL is configured in `app/lib/api.ts`:

```ts
const API_BASE = "https://cmsback.sampaarsh.cloud";
```

## Project Structure

```
app/
├── components/
│   └── Navbar.tsx          # Role-based navigation bar
├── lib/
│   ├── api.ts              # API helper functions
│   └── auth.tsx            # Auth context (login/logout/JWT)
├── login/                  # Login page
├── admin/                  # Admin dashboard + user management
├── patient/                # Patient pages (book, appointments, prescriptions, reports)
├── doctor/                 # Doctor pages (queue, prescription, report)
├── receptionist/           # Receptionist pages (queue manage, TV display)
├── globals.css             # Design system (blue/white theme)
├── layout.tsx              # Root layout with AuthProvider
└── page.tsx                # Redirects to /login
```
