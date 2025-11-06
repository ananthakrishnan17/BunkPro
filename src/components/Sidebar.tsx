import React from "react";
import { NavLink } from "react-router-dom";

const menu = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/masters/products", label: "Product Master" },
  { to: "/masters/employees", label: "Employee Master" },
  { to: "/masters/ledger", label: "Ledger Master" },
  { to: "/masters/shifts", label: "Shift Master" },
  { to: "/masters/pumps", label: "Pump Master" },
  { to: "/masters/tanks", label: "Tank Master" },
  { to: "/transactions", label: "Transactions" },
  { to: "/reports", label: "Reports" },
  { to: "/settings", label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 border-r border-gray-700 hidden md:flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="text-xl font-bold text-green-400">BunkPro</div>
        <div className="text-xs text-gray-400 mt-1">Smart Fuel Management</div>
      </div>

      <nav className="flex-1 p-4 overflow-auto">
        <ul className="space-y-2">
          {menu.map((m) => (
            <li key={m.to}>
              <NavLink
                to={m.to}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded text-sm ${
                    isActive ? "bg-green-600 text-white" : "text-gray-300 hover:bg-gray-700"
                  }`
                }
              >
                {m.label}
              </NavLink>
            </li>
          ))}

          <li className="mt-4 border-t border-gray-700 pt-4">
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/"; // go to login
              }}
              className="w-full text-left px-3 py-2 rounded text-sm text-red-400 hover:bg-gray-700"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>

      <div className="p-4 text-xs text-gray-500 border-t border-gray-700">
        v0.1 • BunkPro
      </div>
    </aside>
  );
}
