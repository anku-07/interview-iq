import type { PaletteMode, PaletteOptions } from "@mui/material/styles";

export const palette = (mode: PaletteMode): PaletteOptions => {
  const whiteColor = "#FFF";
  const lightColor = "#0171BB";
  const darkColor = "#05234A";
  const darkPaperBgColor = "#2F3349";
  const mainColor = mode === "light" ? darkColor : "#D0D4F1";
  const defaultBgColor = mode === "light" ? whiteColor : "#25293C";

  // Convert RGBA to Hex with opacity
  const hexWithOpacity = (hex: string, opacity: number) => {
    const alpha = Math.round(opacity * 255)
      .toString(16)
      .padStart(2, "0");

    return `${hex}${alpha}`;
  };

  return {
    customColors: {
      dark: darkColor,
      main: mainColor,
      light: lightColor,
      lightPaperBg: whiteColor,
      darkPaperBg: darkPaperBgColor,
      bodyBg: mode === "light" ? "#F8F7FA" : defaultBgColor,
      trackBg: mode === "light" ? "#F1F0F2" : "#363B54",
      avatarBg: mode === "light" ? "#DBDADE" : "#4A5072",
      tableHeaderBg: mode === "light" ? "#F6F6F7" : "#4A5072",
      placeText: "#576E6E",
      color514C5F: "#514C5F",
      tocBackground: mode === "light" ? "#FAFAFA" : darkPaperBgColor,
      tocHighlight: mode === "light" ? "#F8F0F0" : "#363B54",
      tocDivider: mode === "light" ? "#F0E7E7" : "#4A5072",
      bgColor: mode === "light" ? "#F8FAFC" : "#0F172A",
    },
    mode,
    common: {
      black: "#000",
      white: whiteColor,
    },
    primary: {
      light: "#4F46E5",
      main: "#4F46E5",
      dark: "#031D3E",
      contrastText: whiteColor,
    },
    secondary: {
      light: "#15355E",
      main: "#7C3AED",
      dark: "#C0F060",
      contrastText: whiteColor,
    },
    error: {
      light: "#ED6F70",
      main: "#EA5455",
      dark: "#CE4A4B",
      contrastText: whiteColor,
    },
    warning: {
      light: "#FFAB5A",
      main: "#FF9F43",
      dark: "#E08C3B",
      contrastText: whiteColor,
    },
    info: {
      light: "#1FD5EB",
      main: "#00CFE8",
      dark: "#00B6CC",
      contrastText: whiteColor,
    },
    success: {
      light: "#42CE80",
      main: "#28C76F",
      dark: "#23AF62",
      contrastText: whiteColor,
    },
    grey: {
      50: "#FAFAFA",
      100: "#F5F5F5",
      200: "#EEEEEE",
      300: "#E0E0E0",
      400: "#BDBDBD",
      500: "#9E9E9E",
      600: "#757575",
      700: "#616161",
      800: "#424242",
      900: "#212121",
      A100: "#F5F5F5",
      A200: "#EEEEEE",
      A400: "#BDBDBD",
      A700: "#616161",
    },
    text: {
      primary: mainColor,
      secondary: hexWithOpacity(mainColor, 0.68),
      disabled: hexWithOpacity(mainColor, 0.42),
    },
    divider: hexWithOpacity(mainColor, 0.16),
    background: {
      paper: mode === "light" ? whiteColor : darkPaperBgColor,
      default: defaultBgColor,
    },
    action: {
      active: hexWithOpacity(mainColor, 0.54),
      hover: hexWithOpacity(mainColor, 0.04),
      selected: hexWithOpacity(mainColor, 0.06),
      selectedOpacity: 0.06,
      disabled: hexWithOpacity(mainColor, 0.26),
      disabledBackground: hexWithOpacity(mainColor, 0.12),
      focus: hexWithOpacity(mainColor, 0.12),
    },
  };
};
