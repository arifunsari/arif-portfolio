"use client";

import { ScrollProgress } from "@/components/shared/scroll-progress";
import { PageLoader } from "@/components/shared/page-loader";
import { CommandPalette } from "@/components/shared/command-palette";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <CommandPalette />
      {children}
    </>
  );
}
