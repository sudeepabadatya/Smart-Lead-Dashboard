
interface Props {
  title: string;
  subtitle: string;
}

const Topbar = ({
  title,
  subtitle,
}: Props) => {

  return (

    <div
      className="
        mb-8
        flex
        items-center
        justify-between
      "
    >

      <div>

        <h1
          className="
            text-4xl
            font-bold
            text-slate-900
            dark:text-white
          "
        >
          {title}
        </h1>

        <p
          className="
            text-slate-500
            mt-2
          "
        >
          {subtitle}
        </p>

      </div>

    </div>

  );

};

export default Topbar;