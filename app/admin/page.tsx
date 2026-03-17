"use client";

import { useEffect, useState } from "react";
import { getClinicInfo } from "../lib/api";

interface ClinicInfo {
  id: number;
  name: string;
  code: string;
  userCount: number;
  appointmentCount: number;
  queueCount: number;
}

export default function AdminDashboard() {
  const [clinic, setClinic] = useState<ClinicInfo | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getClinicInfo()
      .then((data) => setClinic(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading clinic info...</div>;
  if (error) return <div className="page-container"><div className="error-msg">{error}</div></div>;

  return (
    <div className="page-container">
      <h1 className="page-title">Admin Dashboard</h1>

      {clinic && (
        <div className="card">
          <h2>{clinic.name}</h2>
          <p>Clinic Code: <strong>{clinic.code}</strong></p>

          <div className="info-grid">
            <div className="info-item">
              <div className="label">Users</div>
              <div className="value">{clinic.userCount}</div>
            </div>
            <div className="info-item">
              <div className="label">Appointments</div>
              <div className="value">{clinic.appointmentCount}</div>
            </div>
            <div className="info-item">
              <div className="label">Queue Entries</div>
              <div className="value">{clinic.queueCount}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
