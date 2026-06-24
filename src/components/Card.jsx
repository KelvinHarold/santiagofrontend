import React from "react";

export default function Card({ title, value, icon, iconBg }) {
  return (
    <div className="flex items-center px-5 py-6 shadow-sm rounded-md bg-slate-100 transition-transform duration-200 hover:scale-[1.02]">
      <div className={`p-3 rounded-full ${iconBg} bg-opacity-75`}>
        <div className="h-8 w-8 text-white">{icon}</div>
      </div>

      <div className="mx-5">
        <h4 className="text-2xl font-semibold text-brand-900">{value}</h4>
        <div className="text-brand-500">{title}</div>
      </div>
    </div>
  );
}
