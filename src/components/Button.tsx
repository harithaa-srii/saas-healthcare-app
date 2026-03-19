interface ButtonProps {
  label: string;
  onClick?: () => void;
  isLoading?: boolean;
  variant?: "primary" | "secondary" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
}

const Button = ({
  label,
  onClick,
  isLoading = false,
  variant = "primary",
  type = "button",
  disabled = false,
}: ButtonProps) => {
  const variantStyles = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-800",
    danger: "bg-red-500 hover:bg-red-600 text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isLoading || disabled}
      className={`w-full py-2.5 px-5 rounded-xl text-sm font-medium
        transition-all duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[variant]}`}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-4 h-4 border-2 border-white border-t-transparent 
            rounded-full animate-spin" />
          Please wait...
        </span>
      ) : (
        label
      )}
    </button>
  );
};

export default Button;
