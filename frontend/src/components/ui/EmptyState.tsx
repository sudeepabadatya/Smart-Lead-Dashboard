interface EmptyStateProps {

  title: string;

  description: string;

}

const EmptyState = ({
  title,
  description,
}: EmptyStateProps) => {

  return (

    <div
      className="
        bg-white/70
        dark:bg-[#0F172A]
        rounded-3xl
        p-16
        text-center
        border
        border-gray-200
        dark:border-gray-800
      "
    >

      <h2
        className="
          text-3xl
          font-bold
          text-slate-900
          dark:text-white
        "
      >
        {title}
      </h2>

      <p
        className="
          text-slate-500
          dark:text-slate-400
          mt-3
        "
      >
        {description}
      </p>

    </div>

  );

};

export default EmptyState;