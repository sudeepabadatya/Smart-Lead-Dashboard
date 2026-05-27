import {
  useEffect,
  useState,
} from "react";

import api
from "../api/axios";

import {
  FiTrendingUp,
  FiUsers,
  FiTarget,
  FiPieChart,
} from "react-icons/fi";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

import type { Analytics }
from "../types/analytics";

const Analytics = () => {

  const [
    analytics,
    setAnalytics,
  ] = useState<Analytics | null>(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  // FETCH ANALYTICS

  const fetchAnalytics =
    async () => {

      try {

        setLoading(true);

        const res =
          await api.get(
            "/analytics"
          );

        setAnalytics(
          res.data.data
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  useEffect(() => {

    fetchAnalytics();

  }, []);

  // STATUS DATA

  const statusData = [

    {
      name: "New",
      value:
        analytics?.newLeads || 0,
    },

    {
      name: "Qualified",
      value:
        analytics?.qualifiedLeads || 0,
    },

    {
      name: "Lost",
      value:
        analytics?.lostLeads || 0,
    },

  ];

  // SOURCE DATA

  const sourceData = [

    {
      source: "Website",
      leads:
        analytics?.websiteLeads || 0,
    },

    {
      source: "Instagram",
      leads:
        analytics?.instagramLeads || 0,
    },

    {
      source: "Referral",
      leads:
        analytics?.referralLeads || 0,
    },

  ];

  // GROWTH DATA

  const growthData =

    analytics?.monthlyGrowth || [];

  const COLORS = [
    "#6366F1",
    "#10B981",
    "#EF4444",
  ];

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
          Analytics
        </h1>

        <p
          className="
            text-slate-500
            dark:text-slate-400
            mt-3
            text-lg
          "
        >
          Monitor lead performance,
          growth and conversion insights.
        </p>

      </div>

      {/* LOADING */}

      {loading && (

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-6
          "
        >

          {[...Array(4)].map(
            (_, index) => (

              <div
                key={index}
                className="
                  h-40
                  rounded-3xl
                  bg-slate-200
                  dark:bg-slate-800
                  animate-pulse
                "
              />

            )
          )}

        </div>

      )}

      {/* CONTENT */}

      {!loading && (

        <>

          {/* TOP STATS */}

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-4
              gap-6
              mb-8
            "
          >

            {[
              {
                title: "Total Leads",
                value:
                  analytics?.totalLeads || 0,
                icon: <FiUsers />,
              },

              {
                title: "Qualified Leads",
                value:
                  analytics?.qualifiedLeads || 0,
                icon: <FiTarget />,
              },

              {
                title: "Conversion Rate",
                value:
                  `${analytics?.conversionRate || 0}%`,
                icon: <FiTrendingUp />,
              },

              {
                title: "Top Source",
                value:
                  analytics?.topSource || "N/A",
                icon: <FiPieChart />,
              },

            ].map(
              (card, index) => (

                <div
                  key={index}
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
                    hover:shadow-lg
                    transition-all
                  "
                >

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >

                    <div>

                      <p
                        className="
                          text-sm
                          text-slate-500
                        "
                      >
                        {card.title}
                      </p>

                      <h2
                        className="
                          text-4xl
                          font-bold
                          mt-4
                          text-slate-900
                          dark:text-white
                        "
                      >
                        {card.value}
                      </h2>

                    </div>

                    <div
                      className="
                        w-14
                        h-14
                        rounded-2xl
                        bg-indigo-50
                        dark:bg-indigo-500/10
                        flex
                        items-center
                        justify-center
                        text-indigo-600
                        text-2xl
                      "
                    >
                      {card.icon}
                    </div>

                  </div>

                </div>

              )
            )}

          </div>

          {/* CHARTS */}

          <div
            className="
              grid
              grid-cols-1
              xl:grid-cols-3
              gap-6
            "
          >

            {/* GROWTH */}

            <div
              className="
                xl:col-span-2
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

              <div className="mb-6">

                <h2
                  className="
                    text-xl
                    font-semibold
                    text-slate-900
                    dark:text-white
                  "
                >
                  Lead Growth
                </h2>

                <p
                  className="
                    text-sm
                    text-slate-500
                    mt-1
                  "
                >
                  Monthly lead acquisition
                </p>

              </div>

              <div className="h-[350px]">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <AreaChart
                    data={growthData}
                  >

                    <defs>

                      <linearGradient
                        id="colorGrowth"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >

                        <stop
                          offset="5%"
                          stopColor="#6366F1"
                          stopOpacity={0.4}
                        />

                        <stop
                          offset="95%"
                          stopColor="#6366F1"
                          stopOpacity={0}
                        />

                      </linearGradient>

                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis
                      dataKey="month"
                    />

                    <YAxis />

                    <Tooltip />

                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#6366F1"
                      fillOpacity={1}
                      fill="url(#colorGrowth)"
                    />

                  </AreaChart>

                </ResponsiveContainer>

              </div>

            </div>

            {/* PIE */}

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

              <div className="mb-6">

                <h2
                  className="
                    text-xl
                    font-semibold
                    text-slate-900
                    dark:text-white
                  "
                >
                  Lead Status
                </h2>

                <p
                  className="
                    text-sm
                    text-slate-500
                    mt-1
                  "
                >
                  Status distribution
                </p>

              </div>

              <div className="h-[320px]">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <PieChart>

                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={110}
                    >

                      {statusData.map(
                        (_, index) => (

                          <Cell
                            key={index}
                            fill={
                              COLORS[index]
                            }
                          />

                        )
                      )}

                    </Pie>

                    <Tooltip />

                  </PieChart>

                </ResponsiveContainer>

              </div>

            </div>

          </div>

          {/* SOURCE CHART */}

          <div
            className="
              mt-6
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

            <div className="mb-6">

              <h2
                className="
                  text-xl
                  font-semibold
                  text-slate-900
                  dark:text-white
                "
              >
                Lead Sources
              </h2>

              <p
                className="
                  text-sm
                  text-slate-500
                  mt-1
                "
              >
                Source-wise lead generation
              </p>

            </div>

            <div className="h-[350px]">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <BarChart
                  data={sourceData}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="source"
                  />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="leads"
                    fill="#6366F1"
                    radius={[10, 10, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </>

      )}

    </div>

  );

};

export default Analytics;