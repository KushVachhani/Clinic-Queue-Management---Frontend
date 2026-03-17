"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDoctorQueue } from "../lib/api";

interface QueueItem {
  id: number;
  tokenNumber: number;
  status: string;
  patientName: string;
  patientId: number;
  appointmentId: number;
}

export default function DoctorQueuePage() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDoctorQueue()
      .then((data) => setQueue(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading queue...</div>;

  return (
    <div className="page-container">
      <h1 className="page-title">Todays list</h1>

      {error && <div className="error-msg">{error}</div>}

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Token</th>
                <th>Patient</th>
                <th>Status</th>
                <th>Apointment ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((q) => (
                <tr key={q.id}>
                  <td>{q.tokenNumber}</td>
                  <td>{q.patientName}</td>
                  <td>
                    <span className={`badge badge-${q.status}`}>{q.status}</span>
                  </td>
                  <td>{q.appointmentId}</td>
                  <td>
                    <div className="action-buttons">
                      <Link
                        href={`/doctor/prescription?appointmentId=${q.appointmentId}`}
                        className="btn btn-primary btn-small"
                      >
                        Add medicine
                      </Link>
                      <Link
                        href={`/doctor/report?appointmentId=${q.appointmentId}`}
                        className="btn btn-secondary btn-small"
                      >
                        Add report
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {queue.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", color: "#999" }}>
                    No patients in list today.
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
