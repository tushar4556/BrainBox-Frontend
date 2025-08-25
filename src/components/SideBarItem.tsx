import React from "react";

export interface SidebarItemProps {
  icon: React.ReactNode; // pass any icon component
  label: string; // text label
  onClick?: () => void; // optional click handler
}

export const SideBarItem = ({ icon, label, onClick }: SidebarItemProps) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer transition"
    >
      {/* Icon wrapper with fixed size + flex center */}
      <div className="w-8 h-8 flex items-center justify-center">
        {icon}
      </div>

      {/* Label */}
      <span className="text-lg font-medium text-gray-600">{label}</span>
    </div>
  );
};

export default SideBarItem;
