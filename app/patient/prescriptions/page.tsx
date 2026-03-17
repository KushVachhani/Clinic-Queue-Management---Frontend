"use client";

import { useEffect, useState } from "react";
import { getMyPrescriptions } from "../../lib/api";

interface Medicine {
  name: string;
  dosage: string;
  duration: string;
}

interface Prescription {
  id: number;
  medicines: Medicine[];
  notes: string;
  doctor?: { name: string };
  appointment?: {
    appointmentDate: string;
    timeSlot: string;
  };
}

export default function MyPrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyPrescriptions()
      .then((data) => setPrescriptions(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading prescriptions...</div>;

  return (
    <div className="page-container">
      <h1 className="page-title">Prescriptions</h1>

      {error && <div className="error-msg">{error}</div>}

      {prescriptions.length === 0 && (
        <div className="card"><p>No prescriptions found.</p></div>
      )}

      {prescriptions.map((p) => (
        <div className="card" key={p.id}>
          <h2>
            Prescription
            {p.appointment && (
              <span style={{ fontWeight: 400, fontSize: 14, color: "#555", marginLeft: 8 }}>
                {new Date(p.appointment.appointmentDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                {" · "}{p.appointment.timeSlot}
              </span>
            )}
          </h2>
          {p.doctor && <p>Doctor: {p.doctor.name}</p>}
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
                {p.medicines.map((m, i) => (
                  <tr key={i}>
                    <td>{m.name}</td>
                    <td>{m.dosage}</td>
                    <td>{m.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {p.notes && <p style={{ marginTop: 12 }}><strong>Notes:</strong> {p.notes}</p>}
        </div>
      ))}
    </div>
  );
}
