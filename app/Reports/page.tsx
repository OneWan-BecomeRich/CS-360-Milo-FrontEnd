"use client";

import Sidebar from "@/components/ui/sidebard";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import ActionButton from "@/components/ui/actions";
import SalesChart from "@/components/ui/charts";
import { Plus, Download, UserPlus, Cog } from "lucide-react";

export default function Reports() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-black">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-6 text-[#F28C28]">Reports</h1>

        {/* Sales Reports Table */}
        <div className="bg-white p-6 rounded-lg shadow-lg mt-6">
          <h3 className="text-xl font-semibold mb-4 text-[#F28C28]">Monthly Report</h3>
          <table className="w-full border-collapse border border-gray-300 text-left">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-4 py-2">Report</th>
                <th className="border border-gray-300 px-4 py-2">Date Created</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">
                  <Link className="text-[#183b7d] hover:underline" href="/dashboard">
            February 2025 Report
          </Link></td>
                <td className="border border-gray-300 px-4 py-2">2/1/2025</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">
                  <Link className="text-[#183b7d] hover:underline" href="/dashboard1">
            January 2025 Report
          </Link></td>
          <td className="border border-gray-300 px-4 py-2">1/1/2025</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">
                  <Link className="text-[#183b7d] hover:underline" href="/dashboard2">
            December 2024 Report
          </Link></td>
          <td className="border border-gray-300 px-4 py-2">12/1/2024</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">
                  <Link className="text-[#183b7d] hover:underline" href="/dashboard3">
            November 2024 Report
          </Link></td>
          <td className="border border-gray-300 px-4 py-2">11/1/2024</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">
                  <Link className="text-[#183b7d] hover:underline" href="/dashboard4">
            October 2024 Report
          </Link></td>
          <td className="border border-gray-300 px-4 py-2">10/1/2024</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">
                  <Link className="text-[#183b7d] hover:underline" href="/dashboard5">
            September 2024 Report
          </Link></td>
          <td className="border border-gray-300 px-4 py-2">9/1/2024</td>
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
