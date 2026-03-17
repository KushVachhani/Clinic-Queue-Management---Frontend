"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getAppointmentDetails } from "../../../lib/api";

interface Medicine {
  name: string;
  dosage: string;
  duration: string;
}

interface AppointmentDetail {
  id: number;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  queueEntry?: {
    tokenNumber: number;
    status: string;
  };
  prescription?: {
    medicines: Medicine[];
    notes: string;
    doctor?: { name: string };
  };
  report?: {
    diagnosis: string;
    testRecommended: string;
    remarks: string;
    doctor?: { name: string };
  };
}

export default function AppointmentDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const [appointment, setAppointment] = useState<AppointmentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      getAppointmentDetails(id)
        .then((data) => setAppointment(data))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <div className="loading">Loading appointment...</div>;
  if (error) return <div className="page-container"><div className="error-msg">{error}</div></div>;
  if (!appointment) return <div className="page-container"><div className="error-msg">Appointment not found.</div></div>;

  return (
    <div className="page-container">
      <h1 className="page-title">Appointment details</h1>

      <Link href="/patient/appointments" className="back-link">← Back to appointments</Link>

      <div className="card">
        <h2>Appointment</h2>
        <div className="detail-row">
          <strong>Date:</strong>{" "}
          {new Date(appointment.appointmentDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          {" · "}
          <strong>Time:</strong> {appointment.timeSlot}
        </div>
        <div className="detail-row">
          <strong>Token:</strong> {appointment.queueEntry?.tokenNumber ?? "-"}
          {" · "}
          <strong>Status:</strong>{" "}
          <span className={`badge badge-${appointment.queueEntry?.status || "waiting"}`}>
            {appointment.queueEntry?.status || appointment.status}
          </span>
        </div>
      </div>

      <div className="card">
        <h2>Prescription</h2>
        {appointment.prescription ? (
          <>
            <div className="table-wrapper">
              <table className="medicine-table">
                <thead>
                  <tr>
                    <th>Medicine</th>
                    <th>Dosage</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {appointment.prescription.medicines.map((m, i) => (
                    <tr key={i}>
                      <td>{m.name}</td>
                      <td>{m.dosage}</td>
                      <td>{m.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {appointment.prescription.notes && (
              <p style={{ marginTop: 12 }}><strong>Notes:</strong> {appointment.prescription.notes}</p>
            )}
          </>
        ) : (
          <p>No prescription added for this appointment yet.</p>
        )}
      </div>

      <div className="card">
        <h2>Report</h2>
        {appointment.report ? (
          <>
            <div className="detail-row"><strong>Diagnosis:</strong> {appointment.report.diagnosis}</div>
            <div className="detail-row"><strong>Tests:</strong> {appointment.report.testRecommended || "-"}</div>
            <div className="detail-row"><strong>Remarks:</strong> {appointment.report.remarks || "-"}</div>
          </>
        ) : (
          <p>No report added for this appointment yet.</p>
        )}
      </div>
    </div>
  );
}
