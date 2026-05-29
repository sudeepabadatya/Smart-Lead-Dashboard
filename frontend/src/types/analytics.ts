export interface Analytics {
  totalLeads: number;
  newLeads: number;
  qualifiedLeads: number;
  lostLeads: number;
  conversionRate: number;
  topSource: string;
  activeLeads?: number;
  websiteLeads?: number;
  instagramLeads?: number;
  referralLeads?: number;
  monthlyGrowth?: {
    month: string;
    value: number;
  }[];
}
