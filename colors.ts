const lightBackground = "#F8FAFC";
const darkBackground = "#0F172A";
const white = "#FFFFFF";

const sharedColors = {
  common: { black: "#000000", white },
  info: { light: "#1FD5EB", main: "#00CFE8", dark: "#00B6CC" },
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
  shades: {
    primary: { light: "#4F46E5", dark: "#031D3E" },
    secondary: { light: "#15355E", dark: "#C0F060" },
    error: { light: "#ED6F70", dark: "#CE4A4B" },
    warning: { light: "#FFAB5A", dark: "#E08C3B" },
    success: { light: "#42CE80", dark: "#23AF62" },
  },
};

const sharedCustomColors = {
  dark: "#05234A",
  light: "#0171BB",
  lightPaperBg: white,
  darkPaperBg: "#2F3349",
  placeText: "#576E6E",
  color514C5F: "#514C5F",
};

export const lightColors = {
  ...sharedColors,
  primary: "#4F46E5",
  secondary: "#7C3AED",
  background: lightBackground,
  paper: white,
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  border: "#E2E8F0",
  success: "#15803D",
  warning: "#B45309",
  error: "#DC2626",
  customColors: {
    ...sharedCustomColors,
    main: sharedCustomColors.dark,
    bodyBg: "#F8F7FA",
    trackBg: "#F1F0F2",
    avatarBg: "#DBDADE",
    tableHeaderBg: "#F6F6F7",
    tocBackground: "#FAFAFA",
    tocHighlight: "#F8F0F0",
    tocDivider: "#F0E7E7",
    bgColor: lightBackground,
  },
};

export const darkColors = {
  ...sharedColors,
  primary: "#818CF8",
  secondary: "#A78BFA",
  background: darkBackground,
  paper: "#1E293B",
  textPrimary: "#F1F5F9",
  textSecondary: "#94A3B8",
  border: "#334155",
  success: "#4ADE80",
  warning: "#FBBF24",
  error: "#F87171",
  customColors: {
    ...sharedCustomColors,
    main: "#D0D4F1",
    bodyBg: "#25293C",
    trackBg: "#363B54",
    avatarBg: "#4A5072",
    tableHeaderBg: "#4A5072",
    tocBackground: sharedCustomColors.darkPaperBg,
    tocHighlight: "#363B54",
    tocDivider: "#4A5072",
    bgColor: darkBackground,
  },
};
