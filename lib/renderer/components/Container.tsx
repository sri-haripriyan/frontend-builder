import React from "react";
import { RegistryEntry } from "../registry";
import { cn } from "@/lib/utils";

interface ContainerProps {
  className?: string;
  padding?: string;
  margin?: string;
  backgroundColor?: string;
  borderRadius?: string;
}

const ContainerComponent: React.FC<{ props: ContainerProps; children?: React.ReactNode }> = ({
  props,
  children,
}) => {
  const { className, padding, margin, backgroundColor, borderRadius } = props;

  return (
    <div
      className={cn("min-h-[40px] w-full transition-all duration-150", className)}
      style={{
        padding: padding || undefined,
        margin: margin || undefined,
        backgroundColor: backgroundColor || undefined,
        borderRadius: borderRadius || undefined,
      }}
    >
      {children}
    </div>
  );
};

export const ContainerRegistryEntry: RegistryEntry = {
  type: "container",
  displayName: "Container",
  defaultProps: {
    className: "w-full p-6 bg-slate-900/30 border border-slate-900 rounded-xl",
  },
  allowedChildren: ["container", "text", "button", "image", "row", "column"],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: ContainerComponent as any,
};

export default ContainerComponent;
