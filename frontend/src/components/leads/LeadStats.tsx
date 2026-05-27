// =========================================
// src/components/leads/LeadStats.tsx
// =========================================

interface Props {

  total: number;

}

const LeadStats = ({
  total,
}: Props) => {

  return (

    <div
      className="
        mb-6
        bg-white
        dark:bg-[#0F172A]
        border
        border-slate-200
        dark:border-slate-800
        rounded-2xl
        p-6
      "
    >

      <h2
        className="
          text-lg
          text-slate-500
        "
      >
        Total Leads
      </h2>

      <h1
        className="
          text-4xl
          font-bold
          mt-2
        "
      >
        {total}
      </h1>

    </div>

  );

};

export default LeadStats;