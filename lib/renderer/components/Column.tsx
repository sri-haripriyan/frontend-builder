import React from "react";
import { RegistryEntry } from "../registry";
import { cn } from "@/lib/utils";

interface ColumnProps {
  className?: string;
  gap?: string;
  justify?: "start" | "end" | "center" | "between";
  align?: "start" | "end" | "center" | "stretch";
}

const ColumnComponent: React.FC<{ props: ColumnProps; children?: React.ReactNode }> = ({
  props,
  children,
}) => {
  const { className, gap = "gap-4", justify = "start", align = "stretch" } = props;

  const justifyClasses = {
    start: "justify-start",
    end: "justify-end",
    center: "justify-center",
    between: "justify-between",
  };

  const alignClasses = {
    start: "items-start",
    end: "items-end",
    center: "items-center",
    stretch: "items-stretch",
  };

  return (
    <div
      className={cn(
        "flex flex-col flex-1",
        justifyClasses[justify],
        alignClasses[align],
        gap,
        className
      )}
    >
      {children}
    </div>
  );
};

export const ColumnRegistryEntry: RegistryEntry = {
  type: "column",
  displayName: "Column Layout",
  defaultProps: {
    className: "p-2",
    gap: "gap-4",
    justify: "start",
    align: "stretch",
  },
  allowedChildren: ["container", "text", "button", "image", "row", "column"],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: ColumnComponent as any,
};

export default ColumnComponent;
