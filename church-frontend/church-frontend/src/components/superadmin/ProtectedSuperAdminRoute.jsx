import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8080/api";

function ProtectedSuperAdminRoute({ children }) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("token");

    if (!token) {
      setStatus("unauthenticated");
      return () => { active = false; };
    }

    axios.get(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => {
        if (!active) return;
        setStatus(response.data?.role === "ROLE_SYSTEM_ADMIN" ? "authorized" : "forbidden");
      })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem("token");
        setStatus("unauthenticated");
      });

    return () => { active = false; };
  }, []);

  if (status === "checking") {
    return <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>Verifying administrator access...</div>;
  }
  if (status === "unauthenticated") return <Navigate to="/superadmin/login" replace />;
  if (status === "forbidden") return <Navigate to="/admin/dashboard" replace />;
  return children;
}

export default ProtectedSuperAdminRoute;
