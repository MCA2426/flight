import { useState } from "react";
import AdminDashboard from "@/components/admin-dashboard";
import AdminLogin from "@/components/admin-login";
import { AdminProvider, useAdmin } from "@/contexts/admin-context";

function AdminContent() {
  const { isAuthenticated, login } = useAdmin();

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={login} />;
  }

  return <AdminDashboard />;
}

export default function Admin() {
  return (
    <AdminProvider>
      <AdminContent />
    </AdminProvider>
  );
}
