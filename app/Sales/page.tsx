"use client";

import Sidebar from "@/components/ui/sidebard";
import { Card, CardContent } from "@/components/ui/card";
import ActionButton from "@/components/ui/actions";
import SalesChart from "@/components/ui/charts";
import { Plus, Download, UserPlus, Cog } from "lucide-react";

export default function Sales() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-black">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-6 text-[#F28C28]">Sales</h1>

        {/* Metrics Cards - Improved Layout */}
        <div className="grid grid-cols-4 gap-6">
          <Card className="bg-white shadow-lg text-black">
            <CardContent>
              <h3 className="text-md font-medium">Total Sales</h3>
              <p className="text-3xl font-bold">$17,922.2</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg text-black">
            <CardContent>
              <h3 className="text-md font-medium">Total Orders</h3>
              <p className="text-3xl font-bold">356</p>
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
              <p className="text-3xl font-bold">$20,814.46</p>
            </CardContent>
          </Card>
        </div>

        {/* Total Sales Breakdown Table */}
        <div className="bg-white p-6 rounded-lg shadow-lg mt-6">
          <h3 className="text-xl font-semibold mb-4 text-[#F28C28]">Total Sales Breakdown</h3>
          <table className="w-full border-collapse border border-gray-300 text-left">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-4 py-2">Product Title</th>
                <th className="border border-gray-300 px-4 py-2">Product Vendor</th>
                <th className="border border-gray-300 px-4 py-2">Product type</th>
                <th className="border border-gray-300 px-4 py-2">Net Quantity</th>
                <th className="border border-gray-300 px-4 py-2">Gross Sales</th>
                <th className="border border-gray-300 px-4 py-2">Discounts</th>
                <th className="border border-gray-300 px-4 py-2">Returns</th>
                <th className="border border-gray-300 px-4 py-2">Net Sales</th>
                <th className="border border-gray-300 px-4 py-2">Total Sales</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Product 1</td>
                <td className="border border-gray-300 px-4 py-2">Amazon</td>
                <td className="border border-gray-300 px-4 py-2">Home Goods</td>
                <td className="border border-gray-300 px-4 py-2">87</td>
                <td className="border border-gray-300 px-4 py-2">$6,791.84</td>
                <td className="border border-gray-300 px-4 py-2">-$69.94</td>
                <td className="border border-gray-300 px-4 py-2">-$249.72</td>
                <td className="border border-gray-300 px-4 py-2">$6,472.18</td>
                <td className="border border-gray-300 px-4 py-2 text-[#187d18]">$6,472.18</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Product 2</td>
                <td className="border border-gray-300 px-4 py-2">Ebay</td>
                <td className="border border-gray-300 px-4 py-2">Appliances</td>
                <td className="border border-gray-300 px-4 py-2">75</td>
                <td className="border border-gray-300 px-4 py-2">$4,136.37</td>
                <td className="border border-gray-300 px-4 py-2">-$19.38</td>
                <td className="border border-gray-300 px-4 py-2">-$556.93</td>
                <td className="border border-gray-300 px-4 py-2">$3,560.06</td>
                <td className="border border-gray-300 px-4 py-2 text-[#187d18]">$3,560.06</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Product 3</td>
                <td className="border border-gray-300 px-4 py-2">Ebay</td>
                <td className="border border-gray-300 px-4 py-2">Electronics</td>
                <td className="border border-gray-300 px-4 py-2">98</td>
                <td className="border border-gray-300 px-4 py-2">$2,682.49</td>
                <td className="border border-gray-300 px-4 py-2">-$70.28</td>
                <td className="border border-gray-300 px-4 py-2">-$390.28</td>
                <td className="border border-gray-300 px-4 py-2">$2,221.93</td>
                <td className="border border-gray-300 px-4 py-2 text-[#187d18]">$2,221.93</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Product 4</td>
                <td className="border border-gray-300 px-4 py-2">Etsy</td>
                <td className="border border-gray-300 px-4 py-2">Gardening</td>
                <td className="border border-gray-300 px-4 py-2">6</td>
                <td className="border border-gray-300 px-4 py-2">$4,303.20</td>
                <td className="border border-gray-300 px-4 py-2">-$84.69</td>
                <td className="border border-gray-300 px-4 py-2">-$486.92</td>
                <td className="border border-gray-300 px-4 py-2">$3,731.59</td>
                <td className="border border-gray-300 px-4 py-2 text-[#187d18]">$3,731.59</td>
              </tr>
              <tr>
              <td className="border border-gray-300 px-4 py-2">Product 5</td>
                <td className="border border-gray-300 px-4 py-2">Amazon</td>
                <td className="border border-gray-300 px-4 py-2">Clothing</td>
                <td className="border border-gray-300 px-4 py-2">90</td>
                <td className="border border-gray-300 px-4 py-2">$2,900.56</td>
                <td className="border border-gray-300 px-4 py-2">-$71.83</td>
                <td className="border border-gray-300 px-4 py-2">-$892.29</td>
                <td className="border border-gray-300 px-4 py-2">$1,936.44</td>
                <td className="border border-gray-300 px-4 py-2 text-[#187d18]">$1,936.44</td>
              </tr>
              <tr className="font-bold">
                <td className="border border-gray-300 px-4 py-2">Net Sales</td>
                <td className="border border-gray-300 px-4 py-2 ">Amazon</td>
                <td className="border border-gray-300 px-4 py-2 ">Electronics</td>
                <td className="border border-gray-300 px-4 py-2 ">356</td>
                <td className="border border-gray-300 px-4 py-2 ">$20,814.46</td>
                <td className="border border-gray-300 px-4 py-2 ">$316.12</td>
                <td className="border border-gray-300 px-4 py-2 ">$2,576.14</td>
                <td className="border border-gray-300 px-4 py-2 ">$17,922.2</td>
                <td className="border border-gray-300 px-4 py-2 text-[#187d18]">$17,922.2</td>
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
