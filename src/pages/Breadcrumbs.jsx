import React from "react";
import { useLocation } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

export default function Breadcrumbs() {
  const location = useLocation();

  // Split path and remove empty + numeric segments (ids)
  const pathnames = location.pathname
    .split("/")
    .filter((x) => x && isNaN(x)); // remove empty and numbers

  return (
    <nav className="text-sm mb-4" aria-label="Breadcrumb">
      <ol className="list-none p-0 flex items-center flex-wrap gap-1">
        {/* Home segment */}
        <li className="text-brand-900 font-medium">Home</li>

        {/* Dynamic segments */}
        {pathnames.map((name, index) => {
          const displayName = name.charAt(0).toUpperCase() + name.slice(1);
          const isLast = index === pathnames.length - 1;

          return (
            <li key={index} className="flex items-center gap-1">
              <FaChevronRight className="text-brand-500 text-xs" />
              <span
                className={`${
                  isLast
                    ? "text-brand-500 font-medium"
                    : "text-brand-900 font-normal"
                }`}
              >
                {displayName}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
