import React from "react";
import { Link, useLocation } from "react-router-dom";
import { navItems } from "../../util/AdminIcons";

export default function Sidenav({ isOpen, setIsOpen }) {
  const { pathname } = useLocation();

  return (
    <div
      className={`
        fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 shadow-xl z-50
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      <div className="flex items-center justify-between p-4 border-b">
        <h1 className="text-xl font-bold text-primary dark:text-secondary">ilPatsim</h1>
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 rounded hover:bg-primary/10 dark:hover:bg-secondary/10"
          aria-label="Close sidebar"
        >
          ✕
        </button>
      </div>

      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const IconOrUrl = item.icon;   // could be a component or a string URL
          const imgSrc = item.image;     // optional image property (string)

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`
                flex items-center gap-3 p-3 rounded-lg transition-all
                ${isActive
                  ? "bg-primary dark:bg-primary text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                }
              `}
              onClick={() => setIsOpen(false)}
            >
              {/* Prefer item.image, otherwise accept item.icon as URL or component */}
              {imgSrc ? (
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${isActive ? "bg-fuchsia-600" : "bg-fuchsia-500 dark:bg-transparent"}`}>
                  <img
                    src={imgSrc}
                    alt={item.name}
                    className={`w-5 h-5 object-contain ${isActive ? "filter brightness-0 invert" : ""}`}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/icons/fallback.png"; // optional fallback in /public/icons
                    }}
                  />
                </div>
              ) : IconOrUrl ? (
                // If icon is a string URL -> render <img/>
                typeof IconOrUrl === "string" ? (
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${isActive ? "bg-fuchsia-600" : "bg-fuchsia-50 dark:bg-transparent"}`}>
                    <img
                      src={IconOrUrl}
                      alt={item.name}
                      className={`w-6 h-6 object-contain`}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/icons/fallback.png";
                      }}
                    />
                  </div>
                ) : (
                  // icon is a React component (Lucide etc.)
                  <IconOrUrl className={`w-6 h-6 ${isActive ? "text-white" : "text-fuchsia-700"}`} />
                )
              ) : null}

              <span className={`text-sm font-medium ${isActive ? "text-white" : "dark:text-white"}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
