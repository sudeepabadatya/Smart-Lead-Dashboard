import Lead from "../models/Lead";

export const getAnalyticsService =
  async () => {

    const totalLeads =
      await Lead.countDocuments();

    const newLeads =
      await Lead.countDocuments({
        status: "New",
      });

    const qualifiedLeads =
      await Lead.countDocuments({
        status: "Qualified",
      });

    const lostLeads =
      await Lead.countDocuments({
        status: "Lost",
      });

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

    return {

      totalLeads,

      newLeads,

      qualifiedLeads,

      lostLeads,

      sourceStats,

    };

};