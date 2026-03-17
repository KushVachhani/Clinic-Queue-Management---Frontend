"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../lib/auth";
import Navbar from "../components/Navbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user || user.role !== "admin") {
    return <div className="loading">Redirecting...</div>;
  }

  return (
    <div>
      <Navbar role="admin" />
      {children}
    </div>
  );
}
