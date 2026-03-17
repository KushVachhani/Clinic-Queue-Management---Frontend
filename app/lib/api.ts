const API_BASE = "https://cmsback.sampaarsh.cloud";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong");
  }

  return data;
}

export async function loginAPI(email: string, password: string) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function getClinicInfo() {
  return apiFetch("/admin/clinic");
}

export async function getUsers() {
  return apiFetch("/admin/users");
}

export async function createUser(data: {
  name: string;
  email: string;
  password: string;
  role: string;
  phone?: string;
}) {
  return apiFetch("/admin/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function bookAppointment(appointmentDate: string, timeSlot: string) {
  return apiFetch("/appointments", {
    method: "POST",
    body: JSON.stringify({ appointmentDate, timeSlot }),
  });
}

export async function getMyAppointments() {
  return apiFetch("/appointments/my");
}

export async function getAppointmentDetails(id: number) {
  return apiFetch(`/appointments/${id}`);
}

export async function getMyPrescriptions() {
  return apiFetch("/prescriptions/my");
}

export async function getMyReports() {
  return apiFetch("/reports/my");
}

export async function getDoctorQueue() {
  return apiFetch("/doctor/queue");
}

export async function addPrescription(
  appointmentId: number,
  medicines: { name: string; dosage: string; duration: string }[],
  notes: string
) {
  return apiFetch(`/prescriptions/${appointmentId}`, {
    method: "POST",
    body: JSON.stringify({ medicines, notes }),
  });
}

export async function addReport(
  appointmentId: number,
  diagnosis: string,
  testRecommended: string,
  remarks: string
) {
  return apiFetch(`/reports/${appointmentId}`, {
    method: "POST",
    body: JSON.stringify({ diagnosis, testRecommended, remarks }),
  });
}

export async function getQueue(date: string) {
  return apiFetch(`/queue?date=${date}`);
}

export async function updateQueueStatus(id: number, status: string) {
  return apiFetch(`/queue/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
