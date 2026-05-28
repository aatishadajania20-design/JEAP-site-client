"use client";

import SmoothScrollProvider from "./SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      {children}
    </SmoothScrollProvider>
  );
}
