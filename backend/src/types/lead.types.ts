export interface LeadQuery {

  page?: number;

  limit?: number;

  search?: string;

  status?: string;

  source?: string;

  sort?: "latest" | "oldest";

}