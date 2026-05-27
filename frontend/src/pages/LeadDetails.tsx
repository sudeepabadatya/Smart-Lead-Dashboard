import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

import {
  motion,
} from "framer-motion";

import api from "../api/axios";

import {
  FiArrowLeft,
  FiEdit,
  FiMail,
  FiTag,
  FiCalendar,
} from "react-icons/fi";
import type { Lead } from "../types/lead";

import type { Activity } from "../types/activity";
const LeadDetails = () => {

  const { id } = useParams();

  const [
    lead,
    setLead
  ] = useState<Lead | null>(null);

  const [
    activities,
    setActivities
  ] = useState<Activity| null>(null);

  const [
    loading,
    setLoading
  ] = useState(true);

  // FETCH LEAD

  const fetchLead =
    async () => {

      try {

        const res =
          await api.get(
            `/leads/${id}`
          );

        setLead(
          res.data.data
        );

      } catch (error) {

        console.log(error);

      }
    };

  // FETCH ACTIVITIES

  const fetchActivities =
    async () => {

      try {

        const res =
          await api.get(
            `/activities/${id}`
          );

        setActivities(
          res.data.data
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

  useEffect(() => {

    fetchLead();

    fetchActivities();

  }, []);

  // STATUS COLOR

  const getStatusColor =
    (status: string) => {

      switch (status) {

        case "New":
          return "bg-blue-500";

        case "Qualified":
          return "bg-green-500";

        case "Lost":
          return "bg-red-500";

        case "Contacted":
          return "bg-yellow-500";

        default:
          return "bg-gray-500";

      }
    };

  if (loading) {

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-[#020617]
          text-white
          text-2xl
        "
      >
        Loading...
      </div>

    );
  }

  return (
 
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-[#020617]
        via-[#0F172A]
        to-[#111827]
        text-white
        p-8
      "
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

        <div className="flex items-center gap-4">

          <Link
            to="/leads"
            className="
              p-3
              rounded-2xl
              bg-white/10
              hover:bg-white/20
              transition-all
            "
          >

            <FiArrowLeft size={22} />

          </Link>

          <div>

            <h1 className="text-5xl font-bold">
              Lead Details
            </h1>

            <p className="text-slate-400 mt-2">
              Complete lead profile
            </p>

          </div>

        </div>

        {/* EDIT */}

        <button
          className="
            flex
            items-center
            gap-2
            bg-gradient-to-r
            from-indigo-500
            to-purple-500
            px-6
            py-3
            rounded-2xl
            shadow-lg
            hover:scale-105
            transition-all
          "
        >

          <FiEdit />

          Edit Lead

        </button>

      </div>

      {/* GRID */}

      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-8
        "
      >

        {/* LEFT */}

        <motion.div

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          className="
            xl:col-span-1
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            rounded-3xl
            p-8
          "
        >

          {/* AVATAR */}

          <div
            className="
              w-24
              h-24
              rounded-full
              bg-gradient-to-r
              from-indigo-500
              to-purple-500
              flex
              items-center
              justify-center
              text-4xl
              font-bold
              mb-6
            "
          >

            {lead?.name
              ?.charAt(0)
              ?.toUpperCase()}

          </div>

          {/* NAME */}

          <h2 className="text-3xl font-bold">
            {lead?.name}
          </h2>

          {/* EMAIL */}

          <div
            className="
              flex
              items-center
              gap-3
              mt-6
              text-slate-300
            "
          >

            <FiMail />

            {lead?.email}

          </div>

          {/* SOURCE */}

          <div
            className="
              flex
              items-center
              gap-3
              mt-4
              text-slate-300
            "
          >

            <FiTag />

            {lead?.source}

          </div>

          {/* CREATED */}

          <div
            className="
              flex
              items-center
              gap-3
              mt-4
              text-slate-300
            "
          >

            <FiCalendar />

            {
              new Date(
                lead?.createdAt
              ).toLocaleDateString()
            }

          </div>

          {/* STATUS */}

          <div className="mt-8">

            <span
              className={`
                px-5
                py-2
                rounded-full
                text-sm
                font-semibold
                ${getStatusColor(
                  lead?.status
                )}
              `}
            >

              {lead?.status}

            </span>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            delay: 0.2,
          }}

          className="
            xl:col-span-2
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            rounded-3xl
            p-8
          "
        >

          <h2 className="text-3xl font-bold mb-8">
            Activity Timeline
          </h2>

          <div className="space-y-6">

            {
              activities.map(
                (
                  item,
                  index
                ) => (

                  <div
                    key={index}
                    className="
                      flex
                      items-start
                      gap-4
                    "
                  >

                    {/* DOT */}

                    <div
                      className="
                        w-4
                        h-4
                        rounded-full
                        mt-2
                        bg-indigo-500
                      "
                    />

                    {/* CONTENT */}

                    <div
                      className="
                        flex-1
                        bg-white/5
                        border
                        border-white/10
                        p-5
                        rounded-2xl
                      "
                    >

                      <div
                        className="
                          flex
                          items-center
                          justify-between
                        "
                      >

                        <h3 className="font-semibold">

                          {item.action}

                        </h3>

                        <p
                          className="
                            text-sm
                            text-slate-400
                          "
                        >

                          {
                            new Date(
                              item.createdAt
                            ).toLocaleString()
                          }

                        </p>

                      </div>

                      <p
                        className="
                          mt-2
                          text-slate-300
                        "
                      >

                        Performed by:
                        {" "}
                        {item.performedBy}

                      </p>

                    </div>

                  </div>

                )
              )
            }

          </div>

        </motion.div>

      </div>

    </div>

  );

};

export default LeadDetails;