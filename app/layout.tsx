import type { Metadata } from "next";
import { poppins } from "@/mui-theme/fonts";
import "@/styles/global.scss";
import AppProviders from "./providers";

export const metadata: Metadata = {
  title: "Interview IQ",
  description: "Interview IQ interview preparation app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
