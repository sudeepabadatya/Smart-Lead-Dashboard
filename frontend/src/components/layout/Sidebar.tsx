
import { Link } from "react-router-dom";

interface Props {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
}

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}: Props) => {

  return (

    <aside
      className={`
        fixed
        md:static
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

      <h1
        className="
          text-2xl
          font-bold
          mb-10
          text-slate-900
          dark:text-white
        "
      >
        Smart CRM
      </h1>

      <div className="space-y-3">

        {[
          {
            name: "Dashboard",
            path: "/dashboard",
          },

          {
            name: "Leads",
            path: "/leads",
          },

          {
            name: "Analytics",
            path: "/analytics",
          },

          {
            name: "Settings",
            path: "/settings",
          },

        ].map((item) => (

          <Link
            key={item.path}
            to={item.path}
            onClick={() =>
              setSidebarOpen(false)
            }
            className="
              block
              px-4
              py-3
              rounded-2xl
              text-slate-700
              dark:text-slate-300
              hover:bg-slate-100
              dark:hover:bg-slate-800
              transition-all
            "
          >
            {item.name}
          </Link>

        ))}

      </div>

    </aside>

  );

};

export default Sidebar;