import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Auth/Login";
import DashboardPage from "../pages/Dashboard";
import ProductsPage from "../pages/Masters/Products";
import EmployeesPage from "../pages/Masters/Employees";
import LedgerPage from "../pages/Masters/Ledger";
import Layout from "../components/Layout"; // ✅ import Layout
import type { JSX } from "react/jsx-runtime";

function RequireAuth({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/" replace />;
  return children;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🔹 Public Route */}
        <Route path="/" element={<Login />} />

        {/* 🔹 Protected Routes under Layout */}
        <Route
          path="/"
          element={
            <RequireAuth>
              <Layout />
            </RequireAuth>
          }
        >
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="masters/products" element={<ProductsPage />} />
          <Route path="masters/employees" element={<EmployeesPage />} />
          <Route path="masters/ledger" element={<LedgerPage />} />
          <Route path="masters" element={<div className="p-6">Masters list (coming)</div>} />
          <Route path="transactions" element={<div className="p-6">Transactions (coming)</div>} />
          <Route path="reports" element={<div className="p-6">Reports (coming)</div>} />
          <Route path="settings" element={<div className="p-6">Settings (coming)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
