import React from "react";

export default function Header() {
  const user = (() => {
    try { return JSON.parse(localStorage.getItem("user")||"null"); } catch { return null; }
  })();

  return (
    <header className="flex items-center justify-between p-4 border-b border-gray-800 bg-gray-900">
      <div className="flex items-center gap-4">
        <button className="md:hidden px-2 py-1 rounded bg-gray-800 border border-gray-700">Menu</button>
        <h2 className="text-lg font-semibold">Dashboard</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-400 hidden sm:block">Welcome, {user?.username || "Guest"}</div>
        <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-sm text-gray-200">
          {user?.username ? user.username.charAt(0).toUpperCase() : "B"}
        </div>
      </div>
    </header>
  );
}
