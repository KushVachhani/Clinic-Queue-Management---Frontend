"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMyAppointments } from "../../lib/api";

interface Appointment {
  id: number;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  queueEntry?: {
    tokenNumber: number;
    status: string;
  };
}

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyAppointments()
      .then((data) => setAppointments(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading appointments...</div>;

  return (
    <div className="page-container">
      <h1 className="page-title">Appointments</h1>

      {error && <div className="error-msg">{error}</div>}

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Token</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id}>
                  <td>{new Date(a.appointmentDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</td>
                  <td>{a.timeSlot}</td>
                  <td>{a.queueEntry?.tokenNumber ?? "—"}</td>
                  <td>
                    <span className={`badge badge-${a.queueEntry?.status || "waiting"}`}>
                      {a.queueEntry?.status || a.status}
                    </span>
                  </td>
                  <td>
                    <Link href={`/patient/appointments/${a.id}`} className="btn btn-primary btn-small">
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", color: "#999" }}>
                    No appointments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
