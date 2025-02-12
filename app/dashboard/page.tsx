"use client";

import Sidebar from "@/components/ui/sidebard";
import { Card, CardContent } from "@/components/ui/card";
import ActionButton from "@/components/ui/actions";
import SalesChart from "@/components/ui/charts";
import { Plus, Download, UserPlus, Cog } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-black">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-6 text-[#F28C28]">Dashboard</h1>

        {/* Metrics Cards - Improved Layout */}
        <div className="grid grid-cols-4 gap-6">
          <Card className="bg-white shadow-lg text-black">
            <CardContent>
              <h3 className="text-md font-medium">Total Sales</h3>
              <p className="text-3xl font-bold">$6,187.57</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg text-black">
            <CardContent>
              <h3 className="text-md font-medium">Total Orders</h3>
              <p className="text-3xl font-bold">89</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg text-black">
            <CardContent>
              <h3 className="text-md font-medium">Returning Customers</h3>
              <p className="text-3xl font-bold">66.47%</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg text-black">
            <CardContent>
              <h3 className="text-md font-medium">Gross Sales</h3>
              <p className="text-3xl font-bold">$6,202.23</p>
            </CardContent>
          </Card>
        </div>

        {/* Sales & Revenue Graph - Fixed Size, Improved Contrast */}
        <div className="bg-white p-6 rounded-lg shadow-lg mt-6">
          <h3 className="text-xl font-semibold mb-4 text-[#F28C28]">Total Sales Over Time</h3>
          <div className="w-full h-[350px]">
            <SalesChart />
          </div>
        </div>

        {/* Total Sales Breakdown Table */}
        <div className="bg-white p-6 rounded-lg shadow-lg mt-6">
          <h3 className="text-xl font-semibold mb-4 text-[#F28C28]">Total Sales Breakdown</h3>
          <table className="w-full border-collapse border border-gray-300 text-left">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-4 py-2">Category</th>
                <th className="border border-gray-300 px-4 py-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Gross Sales</td>
                <td className="border border-gray-300 px-4 py-2">$6,202.23</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Returns</td>
                <td className="border border-gray-300 px-4 py-2">-$120.00</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Damaged / Lost</td>
                <td className="border border-gray-300 px-4 py-2">-$85.00</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Shipping Charges</td>
                <td className="border border-gray-300 px-4 py-2">$45.00</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Taxes</td>
                <td className="border border-gray-300 px-4 py-2">$430.50</td>
              </tr>
              <tr className="font-bold">
                <td className="border border-gray-300 px-4 py-2">Net Sales</td>
                <td className="border border-gray-300 px-4 py-2 text-[#F28C28]">$6,472.73</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          <ActionButton icon={<Plus />} label="Add Transaction" className="bg-[#F28C28] text-white hover:bg-[#F2C641]" />
          <ActionButton icon={<Download />} label="Export Report" className="bg-gray-800 text-white hover:bg-gray-600" />
          <ActionButton icon={<UserPlus />} label="Invite Team Member" className="bg-gray-800 text-white hover:bg-gray-600" />
          <ActionButton icon={<Cog />} label="Account Settings" className="bg-gray-800 text-white hover:bg-gray-600" />
        </div>
      </main>
    </div>
  );
}
