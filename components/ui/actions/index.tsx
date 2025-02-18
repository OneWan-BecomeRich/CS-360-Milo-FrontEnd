import React from "react";

interface ActionButtonProps {
  icon: React.ReactNode;
  label: string;
  className?: string; // Allow passing custom colors
}

const ActionButton: React.FC<ActionButtonProps> = ({ icon, label, className }) => {
  return (
    <button className={`flex items-center justify-center space-x-2 p-3 rounded-lg text-white font-bold ${className}`}>
      <span className="w-5 h-5">{icon}</span>
      <span>{label}</span>
    </button>
  );
};

export default ActionButton;
