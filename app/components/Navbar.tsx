"use client";

import Link from "next/link";
import { useAuth } from "../lib/auth";

interface NavbarProps {
  role: string;
}

export default function Navbar({ role }: NavbarProps) {
  const { user, logout } = useAuth();

  const adminLinks = [
    { href: "/admin", label: "Darshboard" },
    { href: "/admin/users", label: "Users" },
  ];

  const patientLinks = [
    { href: "/patient", label: "Dashboard" },
    { href: "/patient/book", label: "Book Appointment" },
    { href: "/patient/appointments", label: "Appointments" },
    { href: "/patient/prescriptions", label: "Presription" },
    { href: "/patient/reports", label: "Reports" },
  ];

  const doctorLinks = [
    { href: "/doctor", label: "Todays List" },
    { href: "/doctor/prescription", label: "Add Prescription" },
    { href: "/doctor/report", label: "Add Report" },
  ];

  const receptionistLinks = [
    { href: "/receptionist", label: "Queue" },
    { href: "/receptionist/tv", label: "View TV Screeen" },
  ];

  let links: { href: string; label: string }[] = [];
  if (role === "admin") links = adminLinks;
  else if (role === "patient") links = patientLinks;
  else if (role === "doctor") links = doctorLinks;
  else if (role === "receptionist") links = receptionistLinks;

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="navbar-brand">Clinic Queue Management</span>
        {user && <span className="navbar-clinic">{user.clinicName}</span>}
        {user && <span className={`badge badge-${user.role}`}>{user.role}</span>}
      </div>
      <div className="navbar-right">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="navbar-link">
            {link.label}
          </Link>
        ))}
        <button className="btn-logout" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
