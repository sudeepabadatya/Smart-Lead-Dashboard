import Lead from "../models/Lead";

export const createLeadService =
  async (data: any) => {

    return await Lead.create(data);

};

export const getLeadsService =
  async (
    query: any,
    sortOption: any,
    skip: number,
    limit: number
  ) => {

    const [leads, total] =
      await Promise.all([

        Lead.find(query)
          .sort(sortOption)
          .skip(skip)
          .limit(limit),

        Lead.countDocuments(query),

      ]);

    return {
      leads,
      total,
    };

};

export const getLeadByIdService =
  async (id: string) => {

    return await Lead.findById(id);

};

export const updateLeadService =
  async (
    id: string,
    data: any
  ) => {

    return await Lead.findByIdAndUpdate(

      id,

      data,

      {
        new: true,
      }

    );

};

export const deleteLeadService =
  async (id: string) => {

    return await Lead.findByIdAndDelete(id);

};