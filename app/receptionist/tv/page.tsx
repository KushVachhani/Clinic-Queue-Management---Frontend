"use client";

import { useEffect, useState } from "react";
import { getQueue } from "../../lib/api";

interface QueueEntry {
  id: number;
  tokenNumber: number;
  status: string;
  appointment?: {
    patient?: {
      name: string;
    };
  };
}

export default function TVDisplayPage() {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchQueue = async (d: string) => {
    setLoading(true);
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

  return (
    <div className="page-container">
      <h1 className="page-title">Queue display</h1>

      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <strong>Date</strong>
          <input
            type="date"
            className="form-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ maxWidth: 200 }}
          />
        </div>

        {error && <div className="error-msg">{error}</div>}

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="token-list">
            {queue.map((q) => (
              <div className="token-item" key={q.id}>
                <div className="token-circle">{q.tokenNumber}</div>
                <span>{q.appointment?.patient?.name || "-"}</span>
              </div>
            ))}
            {queue.length === 0 && (
              <p style={{ color: "#999" }}>No queue entries for this date.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
