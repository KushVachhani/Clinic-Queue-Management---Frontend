"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { addPrescription } from "../../lib/api";

function PrescriptionForm() {
  const searchParams = useSearchParams();
  const defaultAppointmentId = searchParams.get("appointmentId") || "";

  const [appointmentId, setAppointmentId] = useState(defaultAppointmentId);
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", duration: "" }]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const addMedicineRow = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  const updateMedicine = (index: number, field: string, value: string) => {
    const updated = [...medicines];
    updated[index] = { ...updated[index], [field]: value };
    setMedicines(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      await addPrescription(Number(appointmentId), medicines, notes);
      setSuccess("Prescription saved successfuly");
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Add Prescription</h1>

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

          <h3 style={{ marginBottom: 12 }}>Medicines</h3>
          {medicines.map((m, i) => (
            <div className="medicine-row" key={i}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Paractamol"
                  value={m.name}
                  onChange={(e) => updateMedicine(i, "name", e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Dosage</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="500 mg"
                  value={m.dosage}
                  onChange={(e) => updateMedicine(i, "dosage", e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Duration</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="5 days"
                  value={m.duration}
                  onChange={(e) => updateMedicine(i, "duration", e.target.value)}
                  required
                />
              </div>
            </div>
          ))}

          <button type="button" className="btn btn-secondary btn-small" onClick={addMedicineRow} style={{ marginBottom: 16 }}>
            + Add medicine
          </button>

          <div className="form-group">
            <label>Notes (optional)</label>
            <textarea
              className="form-textarea"
              placeholder="After food"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Saving..." : "Save Prescription"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AddPrescriptionPage() {
  return (
    <Suspense fallback={<div className="loading">Loading...</div>}>
      <PrescriptionForm />
    </Suspense>
  );
}
