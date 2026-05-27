import { Request, Response }
from "express";

import Lead
from "../models/Lead";

export const getAnalytics =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      // TOTAL LEADS

      const totalLeads =
        await Lead.countDocuments();

      // STATUS COUNTS

      const newLeads =
        await Lead.countDocuments({
          status: "New",
        });

      const qualifiedLeads =
        await Lead.countDocuments({
          status: "Qualified",
        });

      const contactedLeads =
        await Lead.countDocuments({
          status: "Contacted",
        });

      const lostLeads =
        await Lead.countDocuments({
          status: "Lost",
        });

      // REVENUE

      const revenue =
        qualifiedLeads * 5000;

      // CONVERSION RATE

      const conversionRate =
        totalLeads > 0

          ? Number(
              (
                (qualifiedLeads /
                  totalLeads) *
                100
              ).toFixed(1)
            )

          : 0;

      // SOURCE DISTRIBUTION

      const sourceStats =
        await Lead.aggregate([

          {
            $group: {

              _id: "$source",

              total: {
                $sum: 1,
              },

            },
          },

        ]);

      // SOURCE COUNTS

      const websiteLeads =
        sourceStats.find(
          (item) =>
            item._id ===
            "Website"
        )?.total || 0;

      const instagramLeads =
        sourceStats.find(
          (item) =>
            item._id ===
            "Instagram"
        )?.total || 0;

      const referralLeads =
        sourceStats.find(
          (item) =>
            item._id ===
            "Referral"
        )?.total || 0;

      // TOP SOURCE

      const topSourceData =
        [...sourceStats].sort(
          (a, b) =>
            b.total - a.total
        );

      const topSource =
        topSourceData[0]?._id ||
        "N/A";

      // STATUS DISTRIBUTION

      const statusStats =
        await Lead.aggregate([

          {
            $group: {

              _id: "$status",

              total: {
                $sum: 1,
              },

            },
          },

        ]);

      // MONTHLY GROWTH

      const monthlyGrowth =
        await Lead.aggregate([

          {
            $group: {

              _id: {
                month: {
                  $month:
                    "$createdAt",
                },
              },

              total: {
                $sum: 1,
              },

            },
          },

          {
            $sort: {
              "_id.month": 1,
            },
          },

        ]);

      // FORMAT MONTH DATA

      const growthData =
        monthlyGrowth.map(
          (item) => ({

            month: new Date(
              0,
              item._id.month - 1
            ).toLocaleString(
              "default",
              {
                month: "short",
              }
            ),

            value:
              item.total,

          })
        );

      // RESPONSE

      res.status(200).json({

        success: true,

        data: {
monthlyGrowth:
  growthData,
          totalLeads,

          newLeads,

          qualifiedLeads,

          contactedLeads,

          lostLeads,

          revenue,

          conversionRate,

          websiteLeads,

          instagramLeads,

          referralLeads,

          topSource,

          sourceStats,

          statusStats,

          growthData,

        },

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        success: false,

        message:
          "Server Error",

      });

    }

  };