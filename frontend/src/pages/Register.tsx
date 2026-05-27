import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import api from "../api/axios";

import useAuthStore from "../context/authStore";

import toast from "react-hot-toast";

import { motion } from "framer-motion";

const Register = () => {

  const login =
    useAuthStore(
      (state) => state.login
    );

  const navigate =
    useNavigate();

  const [formData,
    setFormData] =
    useState({

      name: "",

      email: "",

      password: "",

    });

  const [loading,
    setLoading] =
    useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  const handleRegister =
    async () => {

      if (!formData.name) {

      toast.error(
        "Name required"
      );

      return;

    }

    if (!formData.email.includes("@")) {

      toast.error(
        "Invalid email"
      );

      return;

    }

    if (formData.password.length < 6) {

      toast.error(
        "Password too short"
      );

      return;

    }

    // API CALL

    try {

      setLoading(true);

      const res =
        await api.post(
          "/auth/register",
          {

            ...formData,

            role: "admin",

          }
        );

      login(

        res.data.data.token,

        res.data.data.user

      );

      toast.success(
        "Account created successfully 🚀"
      );

      navigate(
        "/dashboard"
      );

    } catch (error) {

      toast.error(
        "Registration failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-[#020617]
        relative
        overflow-hidden
        px-6
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute
          w-[500px]
          h-[500px]
          bg-indigo-500/30
          blur-[120px]
          rounded-full
          top-[-100px]
          left-[-100px]
        "
      />

      <div
        className="
          absolute
          w-[500px]
          h-[500px]
          bg-purple-500/20
          blur-[120px]
          rounded-full
          bottom-[-100px]
          right-[-100px]
        "
      />

      {/* CARD */}

      <motion.div

        initial={{
          opacity: 0,
          scale: 0.95,
          y: 30,
        }}

        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}

        transition={{
          duration: 0.6,
        }}

        className="
          relative
          z-10
          grid
          grid-cols-1
          lg:grid-cols-2
          w-full
          max-w-6xl
          rounded-[40px]
          overflow-hidden
          border
          border-white/10
          bg-white/5
          backdrop-blur-2xl
          shadow-2xl
        "
      >

        {/* LEFT */}

        <div
          className="
            hidden
            lg:flex
            flex-col
            justify-between
            p-14
            bg-gradient-to-br
            from-indigo-500
            to-purple-600
            text-white
          "
        >

          <div>

            <h1
              className="
                text-5xl
                font-bold
                leading-tight
              "
            >
              Smart Leads CRM
            </h1>

            <p
              className="
                mt-6
                text-lg
                text-white/80
                leading-relaxed
              "
            >
              Build stronger customer
              relationships, manage
              pipelines, and grow
              revenue faster with
              one powerful platform.
            </p>

          </div>

          {/* TESTIMONIAL */}

          <div
            className="
              bg-white/10
              border
              border-white/20
              rounded-3xl
              p-6
              backdrop-blur-xl
            "
          >

            <p className="text-white/80">
              “Our sales workflow became
              3x faster after switching
              to Smart Leads CRM.”
            </p>

            <div className="mt-5">

              <h3 className="font-semibold">
                Emily Carter
              </h3>

              <p className="text-sm text-white/70">
                Sales Director
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div
          className="
            p-10
            md:p-16
            bg-[#0F172A]/80
            text-white
          "
        >

          <div className="max-w-md mx-auto">

            <h2
              className="
                text-4xl
                font-bold
              "
            >
              Create Account
            </h2>

            <p
              className="
                text-slate-400
                mt-3
              "
            >
              Register to continue
              to your dashboard
            </p>

            {/* FORM */}

            <div className="mt-10 space-y-6">

              {/* FULL NAME */}

              <div>

                <label
                  className="
                    text-sm
                    text-slate-300
                  "
                >
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="
                    w-full
                    mt-2
                    bg-white/5
                    border
                    border-white/10
                    rounded-2xl
                    px-5
                    py-4
                    outline-none
                    focus:border-indigo-500
                    focus:ring-2
                    focus:ring-indigo-500/30
                    transition-all
                  "
                />

              </div>

              {/* EMAIL */}

              <div>

                <label
                  className="
                    text-sm
                    text-slate-300
                  "
                >
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  className="
                    w-full
                    mt-2
                    bg-white/5
                    border
                    border-white/10
                    rounded-2xl
                    px-5
                    py-4
                    outline-none
                    focus:border-indigo-500
                    focus:ring-2
                    focus:ring-indigo-500/30
                    transition-all
                  "
                />

              </div>

              {/* PASSWORD */}

              <div>

                <label
                  className="
                    text-sm
                    text-slate-300
                  "
                >
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  className="
                    w-full
                    mt-2
                    bg-white/5
                    border
                    border-white/10
                    rounded-2xl
                    px-5
                    py-4
                    outline-none
                    focus:border-indigo-500
                    focus:ring-2
                    focus:ring-indigo-500/30
                    transition-all
                  "
                />

              </div>

              {/* TERMS */}

              <label
                className="
                  flex
                  items-center
                  gap-3
                  text-sm
                  text-slate-400
                "
              >

                <input
                  type="checkbox"
                  className="
                    rounded
                    border-white/20
                    bg-white/5
                  "
                />

                I agree to the
                Terms & Conditions

              </label>

              {/* BUTTON */}

              <motion.button

                whileHover={{
                  scale: 1.02,
                }}

                whileTap={{
                  scale: 0.98,
                }}

                onClick={handleRegister}

                disabled={loading}

                className="
                  w-full
                  bg-gradient-to-r
                  from-indigo-500
                  to-purple-600
                  hover:opacity-90
                  transition-all
                  py-4
                  rounded-2xl
                  font-semibold
                  text-lg
                  shadow-xl
                "
              >

                {
                  loading
                    ? "Creating Account..."
                    : "Create Account"
                }

              </motion.button>

            </div>

            {/* FOOTER */}

            <p
              className="
                text-slate-400
                text-center
                mt-8
              "
            >
              Already have
              an account?

              <Link
                to="/"
                className="
                  text-indigo-400
                  ml-2
                  hover:underline
                "
              >
                Login
              </Link>

            </p>

          </div>

        </div>

      </motion.div>

    </div>

  );

};

export default Register;