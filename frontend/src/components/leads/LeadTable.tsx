// =========================================
// src/components/leads/LeadTable.tsx
// =========================================

import { Lead }
from "../../types/lead";

interface Props {

  leads: Lead[];

}

const LeadTable = ({
  leads,
}: Props) => {

  return (

    <div
      className="
        overflow-x-auto
        bg-white
        dark:bg-[#0F172A]
        border
        border-slate-200
        dark:border-slate-800
        rounded-2xl
      "
    >

      <table className="w-full">

        <thead>

          <tr>

            <th className="p-5">
              Name
            </th>

            <th>Email</th>

            <th>Status</th>

            <th>Source</th>

          </tr>

        </thead>

        <tbody>

          {leads.map((lead) => (

            <tr
              key={lead._id}
              className="
                border-t
              "
            >

              <td className="p-5">
                {lead.name}
              </td>

              <td>
                {lead.email}
              </td>

              <td>
                {lead.status}
              </td>

              <td>
                {lead.source}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

};

export default LeadTable;