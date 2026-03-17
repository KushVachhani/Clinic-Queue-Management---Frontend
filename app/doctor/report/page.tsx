"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { addReport } from "../../lib/api";

function ReportForm() {
  const searchParams = useSearchParams();
  const defaultAppointmentId = searchParams.get("appointmentId") || "";

  const [appointmentId, setAppointmentId] = useState(defaultAppointmentId);
  const [diagnosis, setDiagnosis] = useState("");
  const [testRecommended, setTestRecommended] = useState("");
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      await addReport(Number(appointmentId), diagnosis, testRecommended, remarks);
      setSuccess("Report saved successfully");
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Add Report</h1>

      <div className="card">
        {error && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Appointment ID</label>
            <input
              type="number"
              className="form-input"
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Diagnosis *</label>
            <input
              type="text"
              className="form-input"
              placeholder="Head ache"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Test recommended (optional)</label>
            <input
              type="text"
              className="form-input"
              placeholder="Blood pressure test"
              value={testRecommended}
              onChange={(e) => setTestRecommended(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Remarks (optional)</label>
            <textarea
              className="form-textarea"
              placeholder="Take medecine given"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Saving..." : "Save Report"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AddReportPage() {
  return (
    <Suspense fallback={<div className="loading">Loading...</div>}>
      <ReportForm />
    </Suspense>
  );
}
