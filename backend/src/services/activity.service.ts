import Activity from "../models/activity.model";

export const createActivityService =
  async (data: any) => {

    return await Activity.create(data);

};

export const getActivitiesService =
  async () => {

    return await Activity.find()
      .sort({ createdAt: -1 })
      .limit(10);

};