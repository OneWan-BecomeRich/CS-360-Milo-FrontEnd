import React from "react";

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <div className={`rounded-lg border bg-white p-4 shadow ${className}`}>{children}</div>;
};

const CardContent = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <div className={`p-4 ${className}`}>{children}</div>;
};

export { Card, CardContent };
