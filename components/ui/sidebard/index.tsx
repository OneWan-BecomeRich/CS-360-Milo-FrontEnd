import Link from "next/link";
import { Home, CreditCard, BarChart, Users, Settings } from "lucide-react";

const navigationItems = [
  { name: "Home", icon: <Home />, href: "/" },
  { name: "Sales", icon: <CreditCard />, href: "/sales" },
  { name: "Reports", icon: <BarChart />, href: "/reports" },
  { name: "Customers", icon: <Users />, href: "/customers" },
  { name: "Settings", icon: <Settings />, href: "/settings" },
];

const Sidebar = () => {
  return (
    <div className="bg-[#1C1C1C] text-white w-72 min-h-screen p-6">
      {/* Milo Logo - Bigger & More Visible */}
      <h1 className="text-4xl font-bold text-[#F28C28] mb-6">Milo</h1>

      <nav className="mt-4">
        {navigationItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href} 
            className="flex items-center space-x-3 p-3 hover:bg-[#2C2C2C] rounded-lg transition"
          >
            {item.icon}
            <span className="text-lg">{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
