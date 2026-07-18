import React from "react";
import { RegistryEntry } from "../registry";
import { cn } from "@/lib/utils";

interface RowProps {
  className?: string;
  gap?: string;
  justify?: "start" | "end" | "center" | "between" | "around";
  align?: "start" | "end" | "center" | "stretch";
}

const RowComponent: React.FC<{ props: RowProps; children?: React.ReactNode }> = ({
  props,
  children,
}) => {
  const { className, gap = "gap-4", justify = "start", align = "stretch" } = props;

  const justifyClasses = {
    start: "justify-start",
    end: "justify-end",
    center: "justify-center",
    between: "justify-between",
    around: "justify-around",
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
        "flex flex-row w-full flex-wrap",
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

export const RowRegistryEntry: RegistryEntry = {
  type: "row",
  displayName: "Row Layout",
  defaultProps: {
    className: "w-full min-h-[40px] p-2",
    gap: "gap-4",
    justify: "start",
    align: "center",
  },
  allowedChildren: ["column"],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: RowComponent as any,
};

export default RowComponent;
