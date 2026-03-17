"use client";

import { useEffect, useState } from "react";
import { getMyReports } from "../../lib/api";

interface Report {
  id: number;
  diagnosis: string;
  testRecommended: string;
  remarks: string;
  doctor?: { name: string };
  appointment?: {
    appointmentDate: string;
    timeSlot: string;
  };
}

export default function MyReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyReports()
      .then((data) => setReports(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading reports...</div>;

  return (
    <div className="page-container">
      <h1 className="page-title">Reports</h1>

      {error && <div className="error-msg">{error}</div>}

      {reports.length === 0 && (
        <div className="card"><p>No reports found.</p></div>
      )}

      {reports.map((r) => (
        <div className="card" key={r.id}>
          <h2>
            Report
            {r.appointment && (
              <span style={{ fontWeight: 400, fontSize: 14, color: "#555", marginLeft: 8 }}>
                {new Date(r.appointment.appointmentDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                {" · "}{r.appointment.timeSlot}
              </span>
            )}
          </h2>
          {r.doctor && <p>Doctor: {r.doctor.name}</p>}
          <div className="detail-row"><strong>Diagnosis:</strong> {r.diagnosis}</div>
          <div className="detail-row"><strong>Tests:</strong> {r.testRecommended || "—"}</div>
          <div className="detail-row"><strong>Remarks:</strong> {r.remarks || "—"}</div>
        </div>
      ))}
    </div>
  );
}
