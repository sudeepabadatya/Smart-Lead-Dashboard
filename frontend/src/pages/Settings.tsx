import {
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  FiMoon,
  FiLock,
  FiLogOut,
  FiUser,
  FiBell,
  FiShield,
  FiSave,
} from "react-icons/fi";

import useAuthStore
from "../context/authStore";

import useThemeStore
from "../context/themeStore";

const Settings = () => {

  // AUTH

  const user =
    useAuthStore(
      (state) => state.user
    );

  const logout =
    useAuthStore(
      (state) => state.logout
    );

  // THEME

  const toggleTheme =
    useThemeStore(
      (state) => state.toggleTheme
    );

  // STATE

  const [name, setName] =
    useState(user?.name || "");

  const [
    currentPassword,
    setCurrentPassword,
  ] = useState("");

  const [
    newPassword,
    setNewPassword,
  ] = useState("");

  const [
    emailNotifications,
    setEmailNotifications,
  ] = useState(true);

  const [
    leadAlerts,
    setLeadAlerts,
  ] = useState(true);

  const [
    activityAlerts,
    setActivityAlerts,
  ] = useState(false);

  // SAVE PROFILE

  const handleSaveProfile =
    () => {

      toast.success(
        "Profile updated successfully"
      );

    };

  // PASSWORD CHANGE

  const handlePasswordChange =
    () => {

      if (
        !currentPassword ||
        !newPassword
      ) {

        toast.error(
          "Fill all password fields"
        );

        return;

      }

      if (
        newPassword.length < 6
      ) {

        toast.error(
          "Password must be at least 6 characters"
        );

        return;

      }

      toast.success(
        "Password updated successfully"
      );

      setCurrentPassword("");
      setNewPassword("");

    };

  // LOGOUT

  const handleLogout =
    () => {

      logout();

      toast.success(
        "Logged out successfully"
      );

      window.location.href =
        "/";

    };

  return (

    <div
      className="
        min-h-screen
        bg-slate-50
        dark:bg-[#020617]
        p-6
        md:p-8
      "
    >

      {/* CONTAINER */}

      <div
        className="
          max-w-6xl
          mx-auto
        "
      >

        {/* HEADER */}

        <div className="mb-10">

          <h1
            className="
              text-4xl
              md:text-5xl
              font-bold
              tracking-tight
              text-slate-900
              dark:text-white
            "
          >
            Settings
          </h1>

          <p
            className="
              text-slate-500
              dark:text-slate-400
              mt-3
              text-lg
            "
          >
            Manage your account,
            security and preferences.
          </p>

        </div>

        {/* GRID */}

        <div
          className="
            grid
            grid-cols-1
            xl:grid-cols-3
            gap-6
          "
        >

          {/* LEFT COLUMN */}

          <div
            className="
              xl:col-span-2
              space-y-6
            "
          >

            {/* PROFILE */}

            <div
              className="
                bg-white/80
                dark:bg-[#0F172A]/80
                backdrop-blur-2xl
                border
                border-slate-200
                dark:border-slate-800
                rounded-[28px]
                p-6
                shadow-sm
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  mb-6
                "
              >

                <div
                  className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-indigo-500/10
                    flex
                    items-center
                    justify-center
                    text-indigo-500
                    text-xl
                  "
                >
                  <FiUser />
                </div>

                <div>

                  <h2
                    className="
                      text-xl
                      font-semibold
                      text-slate-900
                      dark:text-white
                    "
                  >
                    Profile Information
                  </h2>

                  <p
                    className="
                      text-sm
                      text-slate-500
                    "
                  >
                    Update your account details
                  </p>

                </div>

              </div>

              <div className="space-y-5">

                {/* NAME */}

                <div>

                  <label
                    className="
                      text-sm
                      font-medium
                      text-slate-700
                      dark:text-slate-300
                    "
                  >
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setName(
                        e.target.value
                      )
                    }
                    className="
                      w-full
                      mt-2
                      h-[54px]
                      px-4
                      rounded-2xl
                      border
                      border-slate-200
                      dark:border-slate-700
                      bg-slate-50
                      dark:bg-slate-900
                      text-slate-900
                      dark:text-white
                      outline-none
                      focus:ring-2
                      focus:ring-indigo-500/20
                      focus:border-indigo-500
                      transition-all
                    "
                  />

                </div>

                {/* EMAIL */}

                <div>

                  <label
                    className="
                      text-sm
                      font-medium
                      text-slate-700
                      dark:text-slate-300
                    "
                  >
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={
                      user?.email || ""
                    }
                    disabled
                    className="
                      w-full
                      mt-2
                      h-[54px]
                      px-4
                      rounded-2xl
                      border
                      border-slate-200
                      dark:border-slate-700
                      bg-slate-100
                      dark:bg-slate-800
                      text-slate-500
                      cursor-not-allowed
                    "
                  />

                </div>

                {/* BUTTON */}

                <button
                  onClick={
                    handleSaveProfile
                  }
                  className="
                    h-[52px]
                    inline-flex
                    items-center
                    gap-2
                    px-6
                    rounded-2xl
                    bg-indigo-600
                    hover:bg-indigo-700
                    text-white
                    font-medium
                    shadow-lg
                    hover:shadow-xl
                    transition-all
                  "
                >

                  <FiSave />

                  Save Changes

                </button>

              </div>

            </div>

            {/* SECURITY */}

            <div
              className="
                bg-white/80
                dark:bg-[#0F172A]/80
                backdrop-blur-2xl
                border
                border-slate-200
                dark:border-slate-800
                rounded-[28px]
                p-6
                shadow-sm
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  mb-6
                "
              >

                <div
                  className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-red-500/10
                    flex
                    items-center
                    justify-center
                    text-red-500
                    text-xl
                  "
                >
                  <FiShield />
                </div>

                <div>

                  <h2
                    className="
                      text-xl
                      font-semibold
                    "
                  >
                    Security
                  </h2>

                  <p
                    className="
                      text-sm
                      text-slate-500
                    "
                  >
                    Update your password
                  </p>

                </div>

              </div>

              <div className="space-y-5">

                <input
                  type="password"
                  placeholder="Current Password"
                  value={currentPassword}
                  onChange={(e) =>
                    setCurrentPassword(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    h-[54px]
                    px-4
                    rounded-2xl
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-slate-50
                    dark:bg-slate-900
                  "
                />

                <input
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    h-[54px]
                    px-4
                    rounded-2xl
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-slate-50
                    dark:bg-slate-900
                  "
                />

                <button
                  onClick={
                    handlePasswordChange
                  }
                  className="
                    h-[52px]
                    inline-flex
                    items-center
                    gap-2
                    px-6
                    rounded-2xl
                    bg-slate-900
                    hover:bg-slate-800
                    dark:bg-white
                    dark:text-black
                    text-white
                    font-medium
                    transition-all
                  "
                >

                  <FiLock />

                  Change Password

                </button>

              </div>

            </div>

          </div>

          {/* RIGHT COLUMN */}

          <div className="space-y-6">

            {/* APPEARANCE */}

            <div
              className="
                bg-white/80
                dark:bg-[#0F172A]/80
                backdrop-blur-2xl
                border
                border-slate-200
                dark:border-slate-800
                rounded-[28px]
                p-6
                shadow-sm
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  mb-6
                "
              >

                <div
                  className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-purple-500/10
                    flex
                    items-center
                    justify-center
                    text-purple-500
                    text-xl
                  "
                >
                  <FiMoon />
                </div>

                <div>

                  <h2
                    className="
                      text-xl
                      font-semibold
                    "
                  >
                    Appearance
                  </h2>

                  <p
                    className="
                      text-sm
                      text-slate-500
                    "
                  >
                    Customize dashboard theme
                  </p>

                </div>

              </div>

              <button
                onClick={toggleTheme}
                className="
                  w-full
                  h-[52px]
                  rounded-2xl
                  border
                  border-slate-200
                  dark:border-slate-700
                  hover:bg-slate-50
                  dark:hover:bg-slate-800
                  transition-all
                  font-medium
                "
              >
                Toggle Theme
              </button>

            </div>

            {/* NOTIFICATIONS */}

            <div
              className="
                bg-white/80
                dark:bg-[#0F172A]/80
                backdrop-blur-2xl
                border
                border-slate-200
                dark:border-slate-800
                rounded-[28px]
                p-6
                shadow-sm
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  mb-6
                "
              >

                <div
                  className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-emerald-500/10
                    flex
                    items-center
                    justify-center
                    text-emerald-500
                    text-xl
                  "
                >
                  <FiBell />
                </div>

                <div>

                  <h2
                    className="
                      text-xl
                      font-semibold
                    "
                  >
                    Notifications
                  </h2>

                  <p
                    className="
                      text-sm
                      text-slate-500
                    "
                  >
                    Manage notification settings
                  </p>

                </div>

              </div>

              <div className="space-y-5">

                {[
                  {
                    label:
                      "Email Notifications",
                    value:
                      emailNotifications,
                    setter:
                      setEmailNotifications,
                  },

                  {
                    label:
                      "Lead Alerts",
                    value:
                      leadAlerts,
                    setter:
                      setLeadAlerts,
                  },

                  {
                    label:
                      "Activity Updates",
                    value:
                      activityAlerts,
                    setter:
                      setActivityAlerts,
                  },

                ].map((item) => (

                  <div
                    key={item.label}
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >

                    <p
                      className="
                        text-sm
                        font-medium
                      "
                    >
                      {item.label}
                    </p>

                    <button
                      onClick={() =>
                        item.setter(
                          !item.value
                        )
                      }
                      className={`
                        w-14
                        h-8
                        rounded-full
                        transition-all
                        relative

                        ${
                          item.value
                            ? "bg-indigo-600"
                            : "bg-slate-300"
                        }
                      `}
                    >

                      <div
                        className={`
                          absolute
                          top-1
                          w-6
                          h-6
                          rounded-full
                          bg-white
                          transition-all

                          ${
                            item.value
                              ? "left-7"
                              : "left-1"
                          }
                        `}
                      />

                    </button>

                  </div>

                ))}

              </div>

            </div>

            {/* LOGOUT */}

            <button
              onClick={handleLogout}
              className="
                w-full
                h-[56px]
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-2xl
                border
                border-red-200
                dark:border-red-900
                text-red-600
                hover:bg-red-50
                dark:hover:bg-red-950/30
                font-medium
                transition-all
              "
            >

              <FiLogOut />

              Logout

            </button>

          </div>

        </div>

      </div>

    </div>

  );

};

export default Settings;