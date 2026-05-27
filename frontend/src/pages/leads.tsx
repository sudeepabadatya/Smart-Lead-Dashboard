import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  CSVLink,
} from "react-csv";

import {
  FiDownload,
  FiSearch,
  FiPlus,
  FiTrash2,
  FiEye,
} from "react-icons/fi";

import toast
from "react-hot-toast";

import api
from "../api/axios";

import AddLeadModal
from "../components/AddLeadModal";

import EditLeadModal
from "../components/EditLeadModal";

import useDebounce
from "../hooks/seDebounce";

import type { Lead }
from "../types/lead";

const Leads = () => {

  const [
    leads,
    setLeads,
  ] = useState<Lead[]>([]);

  const [
    search,
    setSearch,
  ] = useState("");

  const debouncedSearch =
    useDebounce(search, 500);

  const [
    status,
    setStatus,
  ] = useState("");

  const [
    source,
    setSource,
  ] = useState("");

  const [
    sort,
    setSort,
  ] = useState("latest");

  const [
    page,
    setPage,
  ] = useState(1);

  const [
    totalPages,
    setTotalPages,
  ] = useState(1);

  const [
    loading,
    setLoading,
  ] = useState(true);

  // FETCH LEADS

  const fetchLeads =
    async () => {

      try {

        setLoading(true);

        const res =
          await api.get(

            `/leads?search=${debouncedSearch}&status=${status}&source=${source}&sort=${sort}&page=${page}`

          );

        setLeads(
          res.data.data
        );

        setTotalPages(
          res.data.pagination.totalPages
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch leads"
        );

      } finally {

        setLoading(false);

      }

    };

  useEffect(() => {

    fetchLeads();

  }, [
    debouncedSearch,
    status,
    source,
    sort,
    page,
  ]);

  // DELETE

  const deleteLead =
    async (
      id: string
    ) => {

      const confirmDelete =
        window.confirm(
          "Delete this lead?"
        );

      if (!confirmDelete)
        return;

      try {

        await api.delete(
          `/leads/${id}`
        );

        setLeads((prev) =>
          prev.filter(
            (lead) =>
              lead._id !== id
          )
        );

        toast.success(
          "Lead deleted"
        );

      } catch (error) {

        toast.error(
          "Failed to delete lead"
        );

      }

    };

  return (

    <div
      className="
        min-h-screen
        bg-slate-50
        dark:bg-[#020617]
        p-5
        md:p-8
      "
    >

      {/* HEADER */}

      <div
        className="
          flex
          flex-col
          xl:flex-row
          xl:items-center
          xl:justify-between
          gap-6
          mb-8
        "
      >

        {/* LEFT */}

        <div>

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
            Leads
          </h1>

          <p
            className="
              mt-3
              text-slate-500
              dark:text-slate-400
            "
          >
            Manage leads,
            customer pipeline
            and conversions.
          </p>

        </div>

        {/* ACTIONS */}

        <div
          className="
            flex
            flex-wrap
            items-center
            gap-4
          "
        >

          {/* EXPORT */}

          <CSVLink
            data={leads}
            filename={`leads-${Date.now()}.csv`}
            className="
              h-[52px]
              px-6
              rounded-2xl
              bg-emerald-500
              hover:bg-emerald-600
              text-white
              font-medium
              inline-flex
              items-center
              justify-center
              gap-2
              shadow-lg
              hover:shadow-xl
              hover:-translate-y-0.5
              transition-all
            "
          >

            <FiDownload />

            Export CSV

          </CSVLink>

          {/* ADD */}

          <AddLeadModal
            fetchLeads={fetchLeads}
          >

            <button
              className="
                h-[52px]
                px-6
                rounded-2xl
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                font-medium
                inline-flex
                items-center
                justify-center
                gap-2
                shadow-lg
                hover:shadow-xl
                hover:-translate-y-0.5
                transition-all
              "
            >

              <FiPlus />

              Add Lead

            </button>

          </AddLeadModal>

        </div>

      </div>

      {/* FILTERS */}

      <div
        className="
          bg-white/80
          dark:bg-[#0F172A]/80
          backdrop-blur-2xl
          border
          border-slate-200
          dark:border-slate-800
          rounded-[28px]
          p-5
          shadow-sm
        "
      >

        <div
          className="
            flex
            flex-wrap
            gap-4
          "
        >

          {/* SEARCH */}

          <div className="relative">

            <FiSearch
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              placeholder="Search leads..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="
                w-full
                md:w-[320px]
                h-[54px]
                pl-12
                pr-4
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
              "
            />

          </div>

          {/* STATUS */}

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="
              h-[54px]
              px-4
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-700
              bg-slate-50
              dark:bg-slate-900
            "
          >

            <option value="">
              All Status
            </option>

            <option value="New">
              New
            </option>

            <option value="Qualified">
              Qualified
            </option>

            <option value="Contacted">
              Contacted
            </option>

            <option value="Lost">
              Lost
            </option>

          </select>

          {/* SOURCE */}

          <select
            value={source}
            onChange={(e) =>
              setSource(
                e.target.value
              )
            }
            className="
              h-[54px]
              px-4
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-700
              bg-slate-50
              dark:bg-slate-900
            "
          >

            <option value="">
              All Sources
            </option>

            <option value="Website">
              Website
            </option>

            <option value="Instagram">
              Instagram
            </option>

            <option value="Referral">
              Referral
            </option>

          </select>

          {/* SORT */}

          <select
            value={sort}
            onChange={(e) =>
              setSort(
                e.target.value
              )
            }
            className="
              h-[54px]
              px-4
              rounded-2xl
              border
              border-slate-200
              dark:border-slate-700
              bg-slate-50
              dark:bg-slate-900
            "
          >

            <option value="latest">
              Latest
            </option>

            <option value="oldest">
              Oldest
            </option>

          </select>

          {/* RESET */}

          <button
            onClick={() => {

              setSearch("");

              setStatus("");

              setSource("");

              setSort("latest");

            }}
            className="
              h-[54px]
              px-5
              rounded-2xl
              bg-slate-900
              dark:bg-white
              dark:text-black
              text-white
              font-medium
            "
          >

            Reset

          </button>

        </div>

      </div>

      {/* RESULTS */}

      <div
        className="
          flex
          items-center
          justify-between
          mt-6
          mb-4
        "
      >

        <p
          className="
            text-slate-500
          "
        >
          Showing
          {" "}
          {leads.length}
          {" "}
          leads
        </p>

      </div>

      {/* LOADING */}

      {loading && (

        <div className="space-y-4">

          {[...Array(5)].map(
            (_, index) => (

              <div
                key={index}
                className="
                  h-20
                  rounded-2xl
                  bg-slate-200
                  dark:bg-slate-800
                  animate-pulse
                "
              />

            )
          )}

        </div>

      )}

      {/* TABLE */}

      {!loading && (

        <div
          className="
            overflow-hidden
            rounded-[32px]
            border
            border-slate-200
            dark:border-slate-800
            bg-white/80
            dark:bg-[#0F172A]/80
            backdrop-blur-2xl
            shadow-sm
          "
        >

          <table className="w-full">

            <thead
              className="
                bg-white
                dark:bg-[#0F172A]
                border-b
                border-slate-200
                dark:border-slate-800
              "
            >

              <tr>

                <th className="p-5 text-left">
                  Name
                </th>

                <th className="text-left">
                  Email
                </th>

                <th className="text-left">
                  Status
                </th>

                <th className="text-left">
                  Source
                </th>

                <th className="text-left">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {leads.length === 0 && (

                <tr>

                  <td
                    colSpan={5}
                    className="
                      text-center
                      py-24
                    "
                  >

                    <h2
                      className="
                        text-3xl
                        font-bold
                      "
                    >
                      No Leads Found
                    </h2>

                    <p
                      className="
                        text-slate-500
                        mt-3
                      "
                    >
                      Add your first lead
                      to start tracking.
                    </p>

                  </td>

                </tr>

              )}

              {leads.map(
                (lead) => (

                  <tr
                    key={lead._id}
                    className="
                      border-t
                      border-slate-200
                      dark:border-slate-800
                      hover:bg-slate-50
                      dark:hover:bg-white/[0.03]
                      transition-all
                    "
                  >

                    {/* NAME */}

                    <td className="p-5">

                      <div
                        className="
                          flex
                          items-center
                          gap-3
                        "
                      >

                        <div
                          className="
                            w-10
                            h-10
                            rounded-full
                            bg-gradient-to-r
                            from-indigo-500
                            to-purple-500
                            flex
                            items-center
                            justify-center
                            text-white
                            font-semibold
                          "
                        >
                          {lead.name
                            .charAt(0)}
                        </div>

                        <div>

                          <h3
                            className="
                              font-semibold
                              text-slate-900
                              dark:text-white
                            "
                          >
                            {lead.name}
                          </h3>

                        </div>

                      </div>

                    </td>

                    {/* EMAIL */}

                    <td>
                      {lead.email}
                    </td>

                    {/* STATUS */}

                    <td>

                      <span
                        className={`
                          px-4
                          py-2
                          rounded-full
                          text-white
                          text-sm

                          ${
                            lead.status === "New"

                              ? "bg-blue-500"

                              : lead.status === "Qualified"

                              ? "bg-green-500"

                              : lead.status === "Lost"

                              ? "bg-red-500"

                              : "bg-yellow-500"
                          }
                        `}
                      >

                        {lead.status}

                      </span>

                    </td>

                    {/* SOURCE */}

                    <td>
                      {lead.source}
                    </td>

                    {/* ACTIONS */}

                    <td className="p-5">

                      <div
                        className="
                          flex
                          items-center
                          gap-3
                        "
                      >

                        <EditLeadModal
                          lead={lead}
                          fetchLeads={fetchLeads}
                        />

                        <Link
                          to={`/leads/${lead._id}`}
                          className="
                            h-10
                            px-4
                            rounded-xl
                            bg-indigo-500/10
                            text-indigo-500
                            inline-flex
                            items-center
                            gap-2
                            hover:bg-indigo-500/20
                          "
                        >

                          <FiEye />

                          View

                        </Link>

                        <button
                          onClick={() =>
                            deleteLead(
                              lead._id
                            )
                          }
                          className="
                            h-10
                            px-4
                            rounded-xl
                            bg-red-500/10
                            text-red-500
                            inline-flex
                            items-center
                            gap-2
                            hover:bg-red-500/20
                          "
                        >

                          <FiTrash2 />

                          Delete

                        </button>

                      </div>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      )}

      {/* PAGINATION */}

      <div
        className="
          flex
          items-center
          justify-center
          gap-4
          mt-8
        "
      >

        <button
          disabled={page === 1}
          onClick={() =>
            setPage(page - 1)
          }
          className="
            h-[48px]
            px-5
            rounded-2xl
            bg-white
            dark:bg-[#111827]
            border
            border-slate-200
            dark:border-slate-700
            disabled:opacity-40
          "
        >

          Previous

        </button>

        <p
          className="
            text-slate-600
            dark:text-slate-300
          "
        >

          Page
          {" "}
          {page}
          {" "}
          of
          {" "}
          {totalPages}

        </p>

        <button
          disabled={
            page === totalPages
          }
          onClick={() =>
            setPage(page + 1)
          }
          className="
            h-[48px]
            px-5
            rounded-2xl
            bg-white
            dark:bg-[#111827]
            border
            border-slate-200
            dark:border-slate-700
            disabled:opacity-40
          "
        >

          Next

        </button>

      </div>

    </div>

  );

};

export default Leads;