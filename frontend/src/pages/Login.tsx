import { useState } from "react";
import {Link,useNavigate,} from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import useAuthStore from "../context/authStore";
import { motion } from "framer-motion";

const Login = () => {

  const navigate =useNavigate();
  const login =useAuthStore((state) => state.login);
  const [email,setEmail] =useState("");
  const [password,setPassword] =useState("");
  const [loading,setLoading] =useState(false);
  const handleLogin =async () => {
    if (!email || !password) {

      toast.error(
        "All fields required"
      );

      return;

    }

    if (!email.includes("@")) {

      toast.error(
        "Invalid email"
      );

      return;

    }

    if (password.length < 6) {

      toast.error(
        "Password too short"
      );

      return;

    }

    try {

      setLoading(true);

      const res =
        await api.post(
          "/auth/login",
          {
            email,
            password,
          }
        );

      login(
        res.data.data.token,
        res.data.data.user
      );

      toast.success(
        "Welcome back to Smart Leads CRM"
      );

      navigate("/dashboard");

    } catch (error) {

      toast.error(
        "Invalid credentials"
      );

    } finally {

      setLoading(false);

    }

  };
      

  return (

    <div className="min-h-screen flex items-center justify-center bg-[#020617] relative overflow-hidden  px-6 ">
      <div className=" w-[500px] h-[500px]  bg-indigo-500/30 blur-[120px] rounded-full top-[-100px] left-[-100px] absolute"/>
      <div className= "absolute w-[500px] h-[500px]  bg-purple-500/20 blur-[120px] rounded-full bottom-[-100px] right-[-100px]"/>

      <motion.div initial={{opacity: 0,scale: 0.95,y: 30,}}
        animate={{opacity: 1,scale: 1,y: 0,}}
        transition={{duration: 0.6,}}
        className=" relative z-10 grid grid-cols-1 lg:grid-cols-2 w-full max-w-6xl rounded-[40px] overflow-hidden border  border-white/10  bg-white/5 backdrop-blur-2xl shadow-2xl">

        <div className="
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
              Manage leads,
              analytics,
              sales pipeline,
              and growth —
              all in one
              enterprise platform.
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
              “This CRM helped us
              increase conversions
              by 38% in just
              2 months.”
            </p>

            <div className="mt-5">

              <h3 className="font-semibold">
                Sarah Johnson
              </h3>

              <p className="text-sm text-white/70">
                Growth Manager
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
              Welcome Back
            </h2>

            <p
              className="
                text-slate-400
                mt-3
              "
            >
              Login to continue
              to your dashboard
            </p>

            {/* FORM */}

            <div className="mt-10 space-y-6">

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
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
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
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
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

              {/* REMEMBER + FORGOT */}

              <div
                className="
                  flex
                  items-center
                  justify-between
                  text-sm
                "
              >

                <label
                  className="
                    flex
                    items-center
                    gap-2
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

                  Remember me

                </label>

                <button
                  className="
                    text-indigo-400
                    hover:text-indigo-300
                    transition-all
                  "
                >
                  Forgot Password?
                </button>

              </div>

              {/* BUTTON */}

              <motion.button

                whileHover={{
                  scale: 1.02,
                }}

                whileTap={{
                  scale: 0.98,
                }}

                onClick={handleLogin}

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
                    ? "Signing In..."
                    : "Sign In"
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
              Don’t have
              an account?

              <Link
                to="/register"
                className="
                  text-indigo-400
                  ml-2
                  hover:underline
                "
              >
                Register
              </Link>

            </p>

          </div>

        </div>

      </motion.div>

    </div>

  );
};

export default Login;