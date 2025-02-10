"use client";

import { useEffect, useState } from "react";
import { BarChart, ShoppingCart, Users, DollarSign, Package, ClipboardList } from "lucide-react";
import axios from "axios";

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalOrders: 120,
    revenue: 45000,
    customers: 89,
    inventory: 230,
    clients: 45,
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("/api/milo-metrics");
        if (response.status === 200) {
          setMetrics(response.data);
        } else {
          console.error("API returned an error status:", response.status);
        }
      } catch (error) {
        console.error("Error fetching metrics", error);
      }
    }
    // Commented out real API call to use mock data instead
    // fetchData();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#F2E3B6] text-[#F2B705]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#F2C641] p-5 shadow-md">
        <h2 className="text-xl font-bold text-[#F2B705]">Milo Dashboard</h2>
        <nav className="mt-5 space-y-3">
          <button className="flex items-center p-3 rounded-lg bg-[#F2D479] w-full">
            <BarChart className="w-5 h-5 mr-2" /> Overview
          </button>
          <button className="flex items-center p-3 rounded-lg hover:bg-[#F2F2F2] w-full">
            <ShoppingCart className="w-5 h-5 mr-2" /> Orders
          </button>
          <button className="flex items-center p-3 rounded-lg hover:bg-[#F2F2F2] w-full">
            <Users className="w-5 h-5 mr-2" /> Customers
          </button>
          <button className="flex items-center p-3 rounded-lg hover:bg-[#F2F2F2] w-full">
            <Package className="w-5 h-5 mr-2" /> Inventory
          </button>
          <button className="flex items-center p-3 rounded-lg hover:bg-[#F2F2F2] w-full">
            <ClipboardList className="w-5 h-5 mr-2" /> Clients
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4 text-[#F2B705]">Milo Dashboard</h1>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-4 bg-white rounded-lg shadow-md">
            <h3 className="text-sm font-semibold">Total Orders</h3>
            <p className="text-xl font-bold">{metrics.totalOrders}</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-md">
            <h3 className="text-sm font-semibold">Revenue</h3>
            <p className="text-xl font-bold">${metrics.revenue}</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-md">
            <h3 className="text-sm font-semibold">Customers</h3>
            <p className="text-xl font-bold">{metrics.customers}</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-md">
            <h3 className="text-sm font-semibold">Inventory</h3>
            <p className="text-xl font-bold">{metrics.inventory}</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-md">
            <h3 className="text-sm font-semibold">Clients</h3>
            <p className="text-xl font-bold">{metrics.clients}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
