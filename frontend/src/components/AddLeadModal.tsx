import { useState } from "react";

import api from "../api/axios";

import toast from "react-hot-toast";

interface Props {
  fetchLeads: () => void;
  children: React.ReactNode;
}

const AddLeadModal = ({
  fetchLeads,
  children,
}: Props) => {

  // MODAL STATE

  const [open, setOpen] =
    useState(false);

  // FORM STATE

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      status: "New",
      source: "Website",
    });

  // LOADING

  const [loading, setLoading] =
    useState(false);

  // SUBMIT
const handleSubmit = async () => {

  // NAME VALIDATION

  if (!formData.name.trim()) {

    toast.error(
      "Lead name is required"
    );

    return;

  }

  // EMAIL VALIDATION

  if (
    !/\S+@\S+\.\S+/.test(
      formData.email
    )
  ) {

    toast.error(
      "Please enter a valid email"
    );

    return;

  }

  try {

    // START LOADING

    setLoading(true);

    // API REQUEST

    const res = await api.post(
      "/leads",
      {
        ...formData,
      }
    );

    // SUCCESS TOAST

    toast.success(
      res.data?.message ||
      "Lead added successfully 🚀"
    );

    // REFRESH LEADS

    await fetchLeads();

    // RESET FORM

    setFormData({
      name: "",
      email: "",
      status: "New",
      source: "Website",
    });

    // CLOSE MODAL

    setOpen(false);

  } catch (error: any) {

    console.log(
      "ADD LEAD ERROR:",
      error
    );

    // BACKEND ERROR MESSAGE

    const message =

      error?.response?.data?.message ||

      error?.response?.data?.error ||

      "Failed to add lead";

    toast.error(message);

  } finally {

    // STOP LOADING

    setLoading(false);

  }

};

  return (

    <>

      {/* TRIGGER BUTTON */}

      <div
        onClick={() => setOpen(true)}
      >
        {children}
      </div>

      {/* MODAL */}

      {open && (

        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/50
            backdrop-blur-sm
            p-4
          "
        >

          {/* MODAL CARD */}

          <div
            className="
              w-full
              max-w-2xl
              rounded-[32px]
              bg-white
              dark:bg-[#0F172A]
              border
              border-slate-200
              dark:border-slate-800
              shadow-2xl
              p-8
              relative
              animate-in
              fade-in
              zoom-in-95
            "
          >

            {/* CLOSE BUTTON */}

            <button
              onClick={() => setOpen(false)}
              className="
                absolute
                top-5
                right-5
                w-10
                h-10
                rounded-full
                bg-slate-100
                dark:bg-slate-800
                hover:scale-105
                transition-all
              "
            >
              ✕
            </button>

            {/* TITLE */}

            <div className="mb-8">

              <h2
                className="
                  text-3xl
                  font-bold
                  text-slate-900
                  dark:text-white
                "
              >
                Add New Lead
              </h2>

              <p
                className="
                  text-slate-500
                  mt-2
                "
              >
                Create a new lead for
                your sales pipeline.
              </p>

            </div>

            {/* FORM */}

            <div
              className="
                grid
                md:grid-cols-2
                gap-5
              "
            >

              {/* NAME */}

              <input
                type="text"
                placeholder="Lead Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="
                  h-[56px]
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

              {/* EMAIL */}

              <input
                type="email"
                placeholder="Lead Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="
                  h-[56px]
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

              {/* STATUS */}

              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value,
                  })
                }
                className="
                  h-[56px]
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
              >

                <option>
                  New
                </option>

                <option>
                  Contacted
                </option>

                <option>
                  Qualified
                </option>

                <option>
                  Lost
                </option>

              </select>

              {/* SOURCE */}

              <select
                value={formData.source}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    source: e.target.value,
                  })
                }
                className="
                  h-[56px]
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
              >

                <option>
                  Website
                </option>

                <option>
                  Instagram
                </option>

                <option>
                  Referral
                </option>

              </select>

            </div>

            {/* ACTIONS */}

            <div
              className="
                flex
                justify-end
                gap-4
                mt-8
              "
            >

              {/* CANCEL */}

              <button
                onClick={() => setOpen(false)}
                className="
                  h-[52px]
                  px-6
                  rounded-2xl
                  border
                  border-slate-200
                  dark:border-slate-700
                  hover:bg-slate-100
                  dark:hover:bg-slate-800
                  transition-all
                "
              >

                Cancel

              </button>

              {/* SUBMIT */}

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="
                  h-[52px]
                  px-6
                  rounded-2xl
                  bg-indigo-600
                  hover:bg-indigo-700
                  text-white
                  font-semibold
                  shadow-lg
                  hover:shadow-xl
                  hover:-translate-y-0.5
                  transition-all
                  duration-300
                  disabled:opacity-50
                "
              >

                {
                  loading
                    ? "Adding..."
                    : "Add Lead"
                }

              </button>

            </div>

          </div>

        </div>

      )}

    </>

  );

};

export default AddLeadModal;