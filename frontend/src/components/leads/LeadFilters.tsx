// =========================================
// src/components/leads/LeadFilters.tsx
// =========================================

interface Props {

  search: string;

  setSearch:
    (value: string) => void;

}

const LeadFilters = ({
  search,
  setSearch,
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

      <input
        type="text"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        placeholder="Search Leads..."
        className="
          w-full
          h-[50px]
          px-4
          rounded-xl
          border
        "
      />

    </div>

  );

};

export default LeadFilters;