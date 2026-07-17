import React from "react";
import { RegistryEntry } from "../registry";
import { cn } from "@/lib/utils";

interface ImageProps {
  src?: string;
  alt?: string;
  className?: string;
  borderRadius?: string;
}

const ImageComponent: React.FC<{ props: ImageProps }> = ({ props }) => {
  const { 
    src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80", 
    alt = "Visual Graphic", 
    className,
    borderRadius
  } = props;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={cn("w-full max-w-full h-auto object-cover border border-slate-900 shadow-md", className)}
      style={{
        borderRadius: borderRadius || "0.5rem"
      }}
    />
  );
};

export const ImageRegistryEntry: RegistryEntry = {
  type: "image",
  displayName: "Image Box",
  defaultProps: {
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    alt: "Premium Backdrop Gradient",
    className: "h-48 rounded-lg",
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: ImageComponent as any,
};

export default ImageComponent;
