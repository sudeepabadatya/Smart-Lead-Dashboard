
interface Props {

  title: string;

  children: React.ReactNode;

}

const ChartCard = ({
  title,
  children,
}: Props) => {

  return (

    <div
      className="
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
          text-xl
          font-semibold
          mb-6
          text-slate-900
          dark:text-white
        "
      >
        {title}
      </h2>

      {children}

    </div>

  );

};

export default ChartCard;