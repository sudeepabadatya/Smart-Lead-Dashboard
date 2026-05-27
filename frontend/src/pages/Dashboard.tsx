import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import api from "../api/axios";
import useAuthStore from "../context/authStore";
import useThemeStore from "../context/themeStore";
import { motion } from "framer-motion";
import {
  FiX,
  FiMenu,
  FiChevronDown,
  FiUser,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import SidebarLink from "../components/ui/SidebarLink";
import TableSkeleton from "../components/ui/TableSkeleton";
import StatCard from "../components/ui/StatCard";
import GradientButton from "../components/ui/GradientButton";
import { FiMoon } from "react-icons/fi";
import type { Analytics } from "../types/analytics";

import type { Activity } from "../types/activity";
const Dashboard = () => {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const [profileOpen, setProfileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const res = await api.get("/analytics");

      setAnalytics(res.data.data);

      const activityRes = await api.get("/activities");

      setActivities(activityRes.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    window.location.href = "/";
  };

  return (
    <div
      className="
        min-h-screen
        flex
        bg-gradient-to-br
        from-slate-100
        via-white
        to-slate-200
        dark:from-[#020617]
        dark:via-[#0F172A]
        dark:to-[#111827]
        transition-all
        duration-300
      "
    >
      {/* SIDEBAR */}

      <motion.aside
        className={`
    fixed
    md:sticky
    top-0
    left-0
    z-50
    w-[260px]
    h-screen
    bg-white/80
    dark:bg-[#111827]/80
    backdrop-blur-2xl
    border-r
    border-gray-200
    dark:border-gray-800
    p-6
    transition-all
    duration-300

    ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
  `}
      >
        {/* SIDEBAR HEADER */}

        <div
          className="
            flex
            items-center
            justify-between
            mb-10
          "
        >
          <h1 className="text-3xl font-bold">Smart CRM</h1>

          {/* CLOSE BUTTON */}

          <button
            onClick={() => setSidebarOpen(false)}
            className="
              md:hidden
              text-3xl
            "
          >
            <FiX />
          </button>
        </div>

        {/* MENU */}

        <ul className="space-y-5 text-lg">
          <SidebarLink
            to="/dashboard"
            label="Dashboard"
            active
            onClick={() => setSidebarOpen(false)}
          />

          <SidebarLink
            to="/leads"
            label="Leads"
            onClick={() => setSidebarOpen(false)}
          />

          <SidebarLink
            to="/analytics"
            label="Analytics"
            onClick={() => setSidebarOpen(false)}
          />

          <SidebarLink
            to="/settings"
            label="Settings"
            onClick={() => setSidebarOpen(false)}
          />
        </ul>
      </motion.aside>

      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="
              fixed
              inset-0
              bg-black/50
              backdrop-blur-sm
              z-40
              md:hidden
            "
        />
      )}

      {/* MAIN */}

      <motion.main
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        className="
flex-1
p-5
md:p-8
max-w-[1700px]
mx-auto
w-full
overflow-visible
"
      >
        {/* TOPBAR */}

        <div
          className="
flex
items-center
justify-between
mb-10
bg-white/60
dark:bg-[#0F172A]/60
backdrop-blur-xl
border
border-gray-200
dark:border-gray-800
rounded-3xl
p-6
relative
z-50
overflow-visible
"
        >
          {/* LEFT */}

          <div className="flex items-center">
            {/* MENU BUTTON */}

            <button
              onClick={() => setSidebarOpen(true)}
              className="
                md:hidden
                text-3xl
                text-slate-900
                dark:text-white
                mr-4
              "
            >
              <FiMenu />
            </button>

            <div>
              <h1
                className="
                  text-3xl md:text-4xl
                  font-bold
                  text-slate-900
                  dark:text-white
                "
              >
                Dashboard
              </h1>

              <p
                className="
                  text-slate-500
                  dark:text-slate-400
                  mt-2
                "
              >
                Welcome back,
                {user?.name} 👋
              </p>
            </div>
          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-4">
            {/* THEME */}

            <button
              onClick={toggleTheme}
              className="
    w-12
    h-12
    rounded-2xl
    flex
    items-center
    justify-center
    bg-white/70
    dark:bg-[#1E293B]
    border
    border-gray-200
    dark:border-gray-700
    hover:scale-105
    transition-all
  "
            >
              <FiMoon />
            </button>

            {/* PROFILE */}

            <div className="relative z-[9999]">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="
        flex
        items-center
        gap-3
        bg-white/70
        dark:bg-[#1E293B]
        border
        border-gray-200
        dark:border-gray-700
        px-4
        py-2
        rounded-2xl
        hover:shadow-lg
        transition-all
      "
              >
                {/* AVATAR */}

                <div
                  className="
          w-11
          h-11
          rounded-full
          bg-gradient-to-r
          from-indigo-500
          to-purple-500
          flex
          items-center
          justify-center
          text-white
          font-bold
          text-lg
        "
                >
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>

                {/* USER INFO */}

                <div className="hidden md:block text-left">
                  <h3
                    className="
            text-sm
            font-semibold
            text-slate-900
            dark:text-white
          "
                  >
                    {user?.name}
                  </h3>

                  <p
                    className="
            text-xs
            text-indigo-500
            font-medium
          "
                  >
                    Admin
                  </p>
                </div>

                {/* ICON */}

                <FiChevronDown
                  className="
          text-slate-500
          dark:text-slate-300
        "
                />
              </button>

              {/* DROPDOWN */}

              {profileOpen && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="
absolute
right-0
top-full
mt-3
w-[260px]
bg-white/95
dark:bg-[#111827]/95
backdrop-blur-2xl
border
border-gray-200
dark:border-gray-700
rounded-3xl
shadow-[0_20px_80px_rgba(0,0,0,0.25)]
overflow-hidden
z-[9999]
"
                >
                  {/* TOP */}

                  <div
                    className="
              p-5
              border-b
              border-gray-200
              dark:border-gray-700
            "
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="
                  w-14
                  h-14
                  rounded-full
                  bg-gradient-to-r
                  from-indigo-500
                  to-purple-500
                  flex
                  items-center
                  justify-center
                  text-white
                  font-bold
                  text-2xl
                "
                      >
                        {user?.name?.charAt(0)?.toUpperCase()}
                      </div>

                      <div>
                        <h2
                          className="
                    font-bold
                    text-slate-900
                    dark:text-white
                  "
                        >
                          {user?.name}
                        </h2>

                        <p
                          className="
                    text-sm
                    text-slate-500
                    dark:text-slate-400
                  "
                        >
                          {user?.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* MENU */}

                  <div className="p-3">
                    {/* PROFILE */}

                    <button
                      className="
                w-full
                flex
                items-center
                gap-3
                p-4
                rounded-2xl
                hover:bg-gray-100
                dark:hover:bg-white/10
                transition-all
              "
                    >
                      <FiUser />

                      <span>My Profile</span>
                    </button>

                    {/* SETTINGS */}

                    <Link
                      to="/settings"
                      className="
                flex
                items-center
                gap-3
                p-4
                rounded-2xl
                hover:bg-gray-100
                dark:hover:bg-white/10
                transition-all
              "
                    >
                      <FiSettings />

                      <span>Settings</span>
                    </Link>

                    {/* LOGOUT */}

                    <GradientButton text="Logout" onClick={handleLogout} />
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
        {/* LOADING */}

        {loading && (
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-5
              gap-6
              relative z-0
            "
          >
            {loading && <TableSkeleton />}
          </div>
        )}
        {/* STATS */}
        {!loading && (
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-5
              gap-6
              relative z-0
            "
          >
            {[
              {
                title: "Total Leads",
                value: analytics?.totalLeads || 0,
                color: "text-slate-900 dark:text-white",
              },

              {
                title: "New Leads",
                value: analytics?.newLeads || 0,
                color: "text-blue-500",
              },

              {
                title: "Qualified",
                value: analytics?.qualifiedLeads || 0,
                color: "text-green-500",
              },

              {
                title: "Lost Leads",
                value: analytics?.lostLeads || 0,
                color: "text-red-500",
              },

              {
                title: "Conversion Rate",
                value: `${analytics?.conversionRate || 0}%`,
                color: "text-purple-500",
              },
            ].map((card, index) => (
              <StatCard
                key={index}
                title={card.title}
                value={card.value}
                color={card.color}
              />
            ))}
          </div>
        )}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-10">
          {/* RECENT ACTIVITY */}

          <div
            className="
      xl:col-span-2
      bg-white/70
      dark:bg-[#0F172A]
      border
      border-gray-200
      dark:border-gray-800
      rounded-3xl
      p-6
      backdrop-blur-xl
    "
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Recent Activity</h2>

              <button
                className="
          text-indigo-500
          text-sm
        "
              >
                View All
              </button>
            </div>

            <div className="space-y-5">
              {activities.map((activity: any) => (
                <div
                  key={activity.id}
                  className="
            flex
            items-center
            justify-between
            border-b
            border-gray-100
            dark:border-gray-800
            pb-4
          "
                >
                  <div>
                    <h3 className="font-medium">{activity.action}</h3>
                    {activity.changes?.map((change: any, index: number) => (
                      <p
                        key={index}
                        className="
          text-xs
          text-slate-500
          mt-1
        "
                      >
                        {change.field}: {change.oldValue}
                        {" → "}
                        {change.newValue}
                      </p>
                    ))}

                    <p
                      className="
                text-sm
                text-slate-500
              "
                    >
                      {activity.leadName}
                    </p>
                  </div>

                  <span
                    className="
              text-xs
              text-slate-400
            "
                  >
                    {new Date(activity.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* QUICK STATS */}

          <div
            className="
      bg-white/70
      dark:bg-[#0F172A]
      border
      border-gray-200
      dark:border-gray-800
      rounded-3xl
      p-6
      backdrop-blur-xl
    "
          >
            <h2
              className="
        text-xl
        font-semibold
        mb-6
      "
            >
              Quick Insights
            </h2>

            <div className="space-y-6">
              <div>
                <p className="text-slate-500 text-sm">Best Source</p>

                <h3 className="text-2xl font-bold">
                  {analytics?.topSource || "N/A"}
                </h3>
              </div>

              <div>
                <p className="text-slate-500 text-sm">Conversion Trend</p>

                <h3
                  className="
            text-2xl
            font-bold
            text-green-500
          "
                >
                  {analytics?.conversionRate || 0}%
                </h3>
              </div>

              <div>
                <p className="text-slate-500 text-sm">Active Leads</p>

                <h3 className="text-2xl font-bold">
                  {analytics?.activeLeads || 0}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </motion.main>
    </div>
  );
};

export default Dashboard;
