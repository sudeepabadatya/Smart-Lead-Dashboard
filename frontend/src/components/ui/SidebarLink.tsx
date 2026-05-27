import { Link } from "react-router-dom";

interface SidebarLinkProps {

  to: string;

  label: string;

  active?: boolean;

  onClick?: () => void;

}

const SidebarLink = ({
  to,
  label,
  active,
  onClick,
}: SidebarLinkProps) => {

  return (

    <li
      className={`
        p-3
        rounded-2xl
        transition-all

        ${
          active
            ? "bg-indigo-500 text-white shadow-lg"
            : `
              hover:bg-gray-100
              dark:hover:bg-white/10
            `
        }
      `}
    >

      <Link
        to={to}
        onClick={onClick}
      >
        {label}
      </Link>

    </li>

  );

};

export default SidebarLink;