import React from "react";
import { RegistryEntry } from "../registry";
import { cn } from "@/lib/utils";

interface TextProps {
  text?: string;
  className?: string;
}

const TextComponent: React.FC<{ props: TextProps }> = ({ props }) => {
  const { text, className } = props;

  return (
    <p className={cn("text-slate-300 text-sm leading-relaxed", className)}>
      {text || "Standard placeholder text block."}
    </p>
  );
};

export const TextRegistryEntry: RegistryEntry = {
  type: "text",
  displayName: "Text Block",
  defaultProps: {
    text: "This is a customizable text paragraph node.",
    className: "text-slate-400 text-sm",
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: TextComponent as any,
};

export default TextComponent;
