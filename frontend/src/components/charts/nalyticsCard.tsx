
interface Props {

  title: string;

  value: string | number;

}

const AnalyticsCard = ({
  title,
  value,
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

      <p
        className="
          text-slate-500
          text-sm
        "
      >
        {title}
      </p>

      <h2
        className="
          text-3xl
          font-bold
          mt-3
          text-slate-900
          dark:text-white
        "
      >
        {value}
      </h2>

    </div>

  );

};

export default AnalyticsCard;