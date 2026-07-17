import React from "react";
import { RegistryEntry } from "../registry";
import { cn } from "@/lib/utils";

interface ButtonProps {
  text?: string;
  className?: string;
  variant?: "primary" | "secondary" | "danger" | "outline";
}

const ButtonComponent: React.FC<{ props: ButtonProps }> = ({ props }) => {
  const { text, className, variant = "primary" } = props;

  const variantClasses = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/10",
    secondary: "bg-slate-800 hover:bg-slate-700 text-slate-200",
    danger: "bg-red-600 hover:bg-red-500 text-white",
    outline: "border border-slate-800 hover:bg-slate-900 text-slate-300",
  };

  return (
    <button
      type="button"
      className={cn(
        "px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-150 pointer-events-none",
        variantClasses[variant],
        className
      )}
    >
      {text || "Trigger"}
    </button>
  );
};

export const ButtonRegistryEntry: RegistryEntry = {
  type: "button",
  displayName: "Button",
  defaultProps: {
    text: "Click Action",
    className: "",
    variant: "primary",
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: ButtonComponent as any,
};

export default ButtonComponent;
