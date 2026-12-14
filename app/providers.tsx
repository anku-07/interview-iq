"use client";

import { environmentManager, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import AppThemeProvider from "@/mui-theme/AppThemeProvider";

let browserQueryClient: QueryClient | undefined;

export default function AppProviders({ children }: { children: ReactNode }) {
  const queryClient = environmentManager.isServer()
    ? new QueryClient()
    : (browserQueryClient ??= new QueryClient());

  return (
    <AppThemeProvider>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster />
      </QueryClientProvider>
    </AppThemeProvider>
  );
}
