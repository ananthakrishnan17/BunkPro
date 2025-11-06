import React from "react";
import Layout from "../../components/Layout";

export default function DashboardPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <section>
          <h3 className="text-gray-300 text-sm">Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="p-4 bg-gray-800 rounded border border-gray-700">
              <div className="text-sm text-gray-400">Today's Sales</div>
              <div className="text-2xl font-bold mt-2">₹ 0.00</div>
            </div>
            <div className="p-4 bg-gray-800 rounded border border-gray-700">
              <div className="text-sm text-gray-400">Stock Alerts</div>
              <div className="text-2xl font-bold mt-2">0</div>
            </div>
            <div className="p-4 bg-gray-800 rounded border border-gray-700">
              <div className="text-sm text-gray-400">Active Shifts</div>
              <div className="text-2xl font-bold mt-2">0</div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-gray-300 text-sm">Quick Actions</h3>
          <div className="flex gap-3 mt-3">
            <button className="px-4 py-2 bg-green-600 rounded">New Bill</button>
            <button className="px-4 py-2 bg-gray-800 border border-gray-700 rounded">Add Stock</button>
            <button className="px-4 py-2 bg-gray-800 border border-gray-700 rounded">Open Shift</button>
          </div>
        </section>

      </div>
    </Layout>
  );
}
