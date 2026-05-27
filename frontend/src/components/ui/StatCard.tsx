import { motion } from "framer-motion";

interface StatCardProps {

  title: string;

  value: string | number;

  color: string;

}

const StatCard = ({
  title,
  value,
  color,
}: StatCardProps) => {

  return (

    <motion.div

        className="
    bg-white/70
    dark:bg-[#0F172A]
    backdrop-blur-xl
    border
    border-gray-200
    dark:border-gray-800
    rounded-3xl
    p-6
    hover:shadow-2xl
    hover:-translate-y-1
    transition-all
    duration-300
  "
>
  <p
    className="
      text-slate-500
      dark:text-slate-400
      text-sm
      font-medium
    "
  >
    {title}
  </p>

  <h2
    className={`
      text-4xl
      font-bold
      mt-5
      ${color}
    `}
  >
    {value}
  </h2>
    </motion.div>

  );

};

export default StatCard;