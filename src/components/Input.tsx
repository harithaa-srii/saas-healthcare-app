import type { ChangeEvent } from "react";

interface InputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  error,
  disabled = false,
}: InputProps) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-4 py-2.5 text-sm rounded-xl border outline-none
          transition-all duration-200
          focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400
          disabled:bg-gray-50 disabled:cursor-not-allowed
          ${error
            ? "border-red-400 bg-red-50 focus:ring-red-300"
            : "border-gray-300 bg-white"
          }`}
      />
      {error && (
        <span className="text-xs text-red-500 mt-0.5">{error}</span>
      )}
    </div>
  );
};

export default Input;
