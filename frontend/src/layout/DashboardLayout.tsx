import {

  useState,
} from "react";
import type { ReactNode } from "react";
import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  FiGrid,
  FiUsers,
  FiBarChart2,
  FiSettings,
  FiMenu,
  FiX,
  FiMoon,
} from "react-icons/fi";

import useThemeStore
from "../context/themeStore";

interface Props {
  children: ReactNode;
}

const DashboardLayout = ({
  children,
}: Props) => {

  const location =
    useLocation();

  const [sidebarOpen,
    setSidebarOpen] =
    useState(false);

  const toggleTheme =
    useThemeStore(
      (state) =>
        state.toggleTheme
    );

  const links = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiGrid />,
    },

    {
      name: "Leads",
      path: "/leads",
      icon: <FiUsers />,
    },

    {
      name: "Analytics",
      path: "/analytics",
      icon: <FiBarChart2 />,
    },

    {
      name: "Settings",
      path: "/settings",
      icon: <FiSettings />,
    },

  ];

  return (

    <div
      className="
        flex
        min-h-screen
        bg-slate-50
        dark:bg-[#020617]
        transition-all
      "
    >

      {/* SIDEBAR */}

      <aside
        className={`
          fixed
          md:sticky
          top-0
          left-0
          z-50
          h-screen
          w-[260px]
          bg-white
          dark:bg-[#0F172A]
          border-r
          border-slate-200
          dark:border-slate-800
          p-6
          transition-all
          duration-300

          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >

        {/* TOP */}

        <div
          className="
            flex
            items-center
            justify-between
            mb-10
          "
        >

          <h1
            className="
              text-2xl
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            Smart CRM
          </h1>

          <button
            onClick={() =>
              setSidebarOpen(false)
            }
            className="md:hidden text-2xl"
          >
            <FiX />
          </button>

        </div>

        {/* LINKS */}

        <div className="space-y-3">

          {links.map((link) => (

            <Link
              key={link.path}
              to={link.path}
              className={`
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-2xl
                transition-all
                font-medium

                ${
                  location.pathname ===
                  link.path

                    ? `
                      bg-indigo-600
                      text-white
                    `

                    : `
                      text-slate-600
                      dark:text-slate-300
                      hover:bg-slate-100
                      dark:hover:bg-slate-800
                    `
                }
              `}
            >

              {link.icon}

              {link.name}

            </Link>

          ))}

        </div>

      </aside>

      {/* OVERLAY */}

      {sidebarOpen && (

        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="
            fixed
            inset-0
            bg-black/40
            z-40
            md:hidden
          "
        />

      )}

      {/* MAIN */}

      <main className="flex-1">

        {/* TOPBAR */}

        <div
          className="
            sticky
            top-0
            z-30
            bg-white/70
            dark:bg-[#020617]/70
            backdrop-blur-xl
            border-b
            border-slate-200
            dark:border-slate-800
            px-6
            py-4
            flex
            items-center
            justify-between
          "
        >

          {/* MOBILE */}

          <button
            onClick={() =>
              setSidebarOpen(true)
            }
            className="
              md:hidden
              text-2xl
              text-slate-900
              dark:text-white
            "
          >
            <FiMenu />
          </button>

          {/* RIGHT */}

          <div className="ml-auto">

            <button
              onClick={toggleTheme}
              className="
                w-11
                h-11
                rounded-2xl
                border
                border-slate-200
                dark:border-slate-700
                flex
                items-center
                justify-center
                bg-white
                dark:bg-slate-900
                text-slate-700
                dark:text-white
              "
            >

              <FiMoon />

            </button>

          </div>

        </div>

        {/* PAGE */}

        <div className="p-6 md:p-8">

          {children}

        </div>

      </main>

    </div>

  );

};

export default DashboardLayout;