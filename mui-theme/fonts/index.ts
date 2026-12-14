import localFont from "next/font/local";

export const poppins = localFont({
  src: [
    { path: "./poppins-latin-200-normal.woff2", weight: "200" },
    { path: "./poppins-latin-300-normal.woff2", weight: "300" },
    { path: "./poppins-latin-400-normal.woff2", weight: "400" },
    { path: "./poppins-latin-500-normal.woff2", weight: "500" },
    { path: "./poppins-latin-600-normal.woff2", weight: "600" },
    { path: "./poppins-latin-700-normal.woff2", weight: "700" },
    { path: "./poppins-latin-800-normal.woff2", weight: "800" },
  ],
  display: "swap",
  variable: "--font-poppins",
  preload: false,
});
