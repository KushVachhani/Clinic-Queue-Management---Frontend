"use client";

import { useEffect, useState } from "react";
import { getQueue, updateQueueStatus } from "../lib/api";

interface QueueEntry {
  id: number;
  tokenNumber: number;
  status: string;
  queueDate: string;
  appointmentId: number;
  appointment?: {
    timeSlot?: string;
    patient?: {
      name: string;
      phone: string;
    };
  };
}

export default function ReceptionistQueuePage() {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchQueue = async (d: string) => {
    setLoading(true);
    setError("");
    try {
      const data = await getQueue(d);
      setQueue(data);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue(date);
  }, [date]);

  const handleStatusUpdate = async (id: number, newStatus: string) => {
    try {
      await updateQueueStatus(id, newStatus);
      fetchQueue(date);
    } catch (err: unknown) {
      if (err instanceof Error) alert(err.message);
    }
  };

  const getActionButtons = (entry: QueueEntry) => {
    const buttons = [];
    if (entry.status === "waiting") {
      buttons.push(
        <button
          key="ip"
          className="btn btn-primary btn-small"
          onClick={() => handleStatusUpdate(entry.id, "in-progress")}
        >
          In progress
        </button>
      );
      buttons.push(
        <button
          key="skip"
          className="btn btn-secondary btn-small"
          onClick={() => handleStatusUpdate(entry.id, "skipped")}
        >
          Skip
        </button>
      );
    } else if (entry.status === "in_progress" || entry.status === "in-progress") {
      buttons.push(
        <button
          key="done"
          className="btn btn-primary btn-small"
          onClick={() => handleStatusUpdate(entry.id, "done")}
        >
          Done
        </button>
      );
    }
    return buttons;
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Queue</h1>

      <div className="card">
        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            className="form-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ maxWidth: 220 }}
          />
        </div>
      </div>

      {error && <div className="error-msg">{error}</div>}

      <div className="card">
        {loading ? (
          <div className="loading">Loading queue...</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Patient</th>
                  <th>Phone</th>
                  <th>Time slot</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.map((q) => (
                  <tr key={q.id}>
                    <td>{q.tokenNumber}</td>
                    <td>{q.appointment?.patient?.name || "---"}</td>
                    <td>{q.appointment?.patient?.phone || "---"}</td>
                    <td>{q.appointment?.timeSlot || "---"}</td>
                    <td>
                      <span className={`badge badge-${q.status}`}>{q.status}</span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        {getActionButtons(q)}
                      </div>
                    </td>
                  </tr>
                ))}
                {queue.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", color: "#999" }}>
                      No queue entries for this date.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
