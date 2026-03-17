"use client";

import Link from "next/link";

export default function PatientDashboard() {
  return (
    <div className="page-container">
      <h1 className="page-title">Patient Dashboard</h1>

      <div className="card">
        <h2>Welcome</h2>
        <p>Use the menu to book appointments, view appointments, prescriptions, or medical reports.</p>

        <div className="quick-links">
          <Link href="/patient/book" className="quick-link quick-link-primary">
            Book Appointment
          </Link>
          <Link href="/patient/appointments" className="quick-link">
            Appointments
          </Link>
          <Link href="/patient/prescriptions" className="quick-link">
            Prescriptions
          </Link>
          <Link href="/patient/reports" className="quick-link">
            Reports
          </Link>
        </div>
      </div>
    </div>
  );
}
