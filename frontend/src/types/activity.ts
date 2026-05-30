import type { ReactNode } from "react";
export interface Activity {
  changes: any;
  performedBy: ReactNode;

  _id: string;

  action: string;

  leadName: string;

  createdAt: string;

}