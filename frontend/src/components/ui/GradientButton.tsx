interface GradientButtonProps {

  text: string;

  onClick?: () => void;

  type?: "button" | "submit";

  disabled?: boolean;

}

const GradientButton = ({
  text,
  onClick,
  type = "button",
  disabled,
}: GradientButtonProps) => {

  return (

    <button

      type={type}

      onClick={onClick}

      disabled={disabled}

      className="
        bg-gradient-to-r
        from-indigo-500
        to-purple-600
        text-white
        px-5
        py-3
        rounded-2xl
        shadow-lg
        hover:scale-105
        transition-all
        disabled:opacity-50
      "
    >

      {text}

    </button>

  );

};

export default GradientButton;