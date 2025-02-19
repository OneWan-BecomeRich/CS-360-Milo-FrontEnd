"use client";

import Sidebar from "@/components/ui/sidebard";
import { Card, CardContent } from "@/components/ui/card";
import ActionButton from "@/components/ui/actions";
import SalesChart from "@/components/ui/charts";
import { Plus, Download, UserPlus, Cog } from "lucide-react";
import Link from "next/link";

export default function Customers() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-black">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-6 text-[#F28C28]">Customers</h1>

        {/* Customers Table */}
        <div className="bg-white p-6 rounded-lg shadow-lg mt-6">
          <table className="w-full border-collapse border border-gray-300 text-left">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-4 py-2">Customer Name</th>
                <th className="border border-gray-300 px-4 py-2">ID</th>
                <th className="border border-gray-300 px-4 py-2">Email</th>
                <th className="border border-gray-300 px-4 py-2">Location</th>
                <th className="border border-gray-300 px-4 py-2">Orders</th>
                <th className="border border-gray-300 px-4 py-2">Amount Spent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Thomas Wayne</td>
                <td className="border border-gray-300 px-4 py-2">78912</td>
                <td className="border border-gray-300 px-4 py-2">Thwayne@gmail.com </td>
                <td className="border border-gray-300 px-4 py-2">20 Shady Avenue
                Lilburn, GA 30047</td>
                <td className="border border-gray-300 px-4 py-2">3</td>
                <td className="border border-gray-300 px-4 py-2">$300</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Kataleya Hawkins</td>
                <td className="border border-gray-300 px-4 py-2">78923</td>
                <td className="border border-gray-300 px-4 py-2">fmerges@aol.com </td>
                <td className="border border-gray-300 px-4 py-2">9463 Garden Ave.
                Stow, OH 44224</td>
                <td className="border border-gray-300 px-4 py-2">5</td>
                <td className="border border-gray-300 px-4 py-2">$500</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Harmony Bryant</td>
                <td className="border border-gray-300 px-4 py-2">92347</td>
                <td className="border border-gray-300 px-4 py-2">torgox@att.net </td>
                <td className="border border-gray-300 px-4 py-2">295 NE. High Ridge St.
                Chicago Heights, IL 60411</td>
                <td className="border border-gray-300 px-4 py-2">2</td>
                <td className="border border-gray-300 px-4 py-2">$200</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Cara Bridges</td>
                <td className="border border-gray-300 px-4 py-2">98473</td>
                <td className="border border-gray-300 px-4 py-2">temmink@me.com</td>
                <td className="border border-gray-300 px-4 py-2">85 Pacific Dr.
                Irvington, NJ 07111</td>
                <td className="border border-gray-300 px-4 py-2">7</td>
                <td className="border border-gray-300 px-4 py-2">$700</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Kendall Hester</td>
                <td className="border border-gray-300 px-4 py-2">87236</td>
                <td className="border border-gray-300 px-4 py-2">fallorn@hotmail.com </td>
                <td className="border border-gray-300 px-4 py-2">68 Campfire Street
                Fairburn, GA 30213</td>
                <td className="border border-gray-300 px-4 py-2">1</td>
                <td className="border border-gray-300 px-4 py-2">$100</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Sage Wilcox</td>
                <td className="border border-gray-300 px-4 py-2">83497</td>
                <td className="border border-gray-300 px-4 py-2">sriha@mac.com </td>
                <td className="border border-gray-300 px-4 py-2">261 S. Pheasant Street
                Saint Charles, IL 60174</td>
                <td className="border border-gray-300 px-4 py-2">1</td>
                <td className="border border-gray-300 px-4 py-2">$100</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Kendall Proctor</td>
                <td className="border border-gray-300 px-4 py-2">98754</td>
                <td className="border border-gray-300 px-4 py-2">maneesh@aol.com</td>
                <td className="border border-gray-300 px-4 py-2">7350 Newcastle Rd.
                Niceville, FL 32578</td>
                <td className="border border-gray-300 px-4 py-2">2</td>
                <td className="border border-gray-300 px-4 py-2">$200</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Helen Wade</td>
                <td className="border border-gray-300 px-4 py-2">56845</td>
                <td className="border border-gray-300 px-4 py-2">cgarcia@yahoo.com </td>
                <td className="border border-gray-300 px-4 py-2">153 Canal Rd.
                Green Cove Springs, FL 32043</td>
                <td className="border border-gray-300 px-4 py-2">5</td>
                <td className="border border-gray-300 px-4 py-2">$500</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Amaris Craig</td>
                <td className="border border-gray-300 px-4 py-2">84658</td>
                <td className="border border-gray-300 px-4 py-2">juliano@verizon.net </td>
                <td className="border border-gray-300 px-4 py-2">554 Shipley Rd.
                Tuscaloosa, AL 35405</td>
                <td className="border border-gray-300 px-4 py-2">3</td>
                <td className="border border-gray-300 px-4 py-2">$300</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Esmeralda McKee</td>
                <td className="border border-gray-300 px-4 py-2">21685</td>
                <td className="border border-gray-300 px-4 py-2">boein@verizon.net </td>
                <td className="border border-gray-300 px-4 py-2">109 Lyme St.
                Findlay, OH 45840</td>
                <td className="border border-gray-300 px-4 py-2">1</td>
                <td className="border border-gray-300 px-4 py-2">$100</td>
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
