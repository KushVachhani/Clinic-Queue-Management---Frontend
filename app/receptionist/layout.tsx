"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../lib/auth";
import Navbar from "../components/Navbar";

export default function ReceptionistLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "receptionist")) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!user || user.role !== "receptionist") return <div className="loading">Redirecting...</div>;

  return (
    <div>
      <Navbar role="receptionist" />
      {children}
    </div>
  );
}
