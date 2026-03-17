"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../lib/auth";
import Navbar from "../components/Navbar";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "patient")) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!user || user.role !== "patient") return <div className="loading">Redirecting...</div>;

  return (
    <div>
      <Navbar role="patient" />
      {children}
    </div>
  );
}
