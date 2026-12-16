import { Box, styled } from "@mui/material";
import { alpha } from "@mui/material/styles";

interface CommonUploadStyledProps {
  isDragging?: boolean;
  hasError?: boolean;
  hasFile?: boolean;
  disabled?: boolean;
}

export const CommonUploadStyled = styled(Box, {
  shouldForwardProp: (prop) =>
    !["isDragging", "hasError", "hasFile", "disabled"].includes(String(prop)),
})<CommonUploadStyledProps>(({
  theme,
  isDragging,
  hasError,
  hasFile,
  disabled,
}) => {
  const accentColor = hasError
    ? theme.palette.error.main
    : hasFile
      ? theme.palette.success.main
      : theme.palette.primary.main;

  const borderColor = hasError
    ? theme.palette.error.main
    : isDragging
      ? theme.palette.primary.main
      : hasFile
        ? alpha(theme.palette.success.main, 0.5)
        : alpha(theme.palette.primary.main, 0.35);

  const bgColor = disabled
    ? theme.palette.action.disabledBackground
    : isDragging
      ? alpha(theme.palette.primary.main, 0.08)
      : hasError
        ? alpha(theme.palette.error.main, 0.04)
        : hasFile
          ? alpha(theme.palette.success.main, 0.04)
          : theme.palette.background.paper;

  return {
    width: "100%",

    ".uploadDropzone": {
      position: "relative",
      overflow: "hidden",
      border: `1.5px dashed ${borderColor}`,
      borderRadius: "12px",
      padding: hasFile ? "16px 20px" : "28px 20px",
      backgroundColor: bgColor,
      transition:
        "border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.7 : 1,

      ...(!disabled && {
        "&:hover, &:focus-within": {
          borderColor: hasError
            ? theme.palette.error.main
            : hasFile
              ? theme.palette.success.main
              : theme.palette.primary.main,
          backgroundColor: hasError
            ? alpha(theme.palette.error.main, 0.06)
            : hasFile
              ? alpha(theme.palette.success.main, 0.06)
              : alpha(theme.palette.primary.main, 0.04),
          boxShadow: `0 0 0 3px ${alpha(accentColor, 0.08)}`,
        },
      }),

      "@media (max-width: 599px)": {
        padding: hasFile ? "14px 16px" : "22px 16px",
      },
    },

    ".uploadInput": {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      opacity: 0,
      cursor: disabled ? "not-allowed" : "pointer",
      zIndex: 1,
    },

    ".uploadBox": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      textAlign: "center",
      gap: "10px",
      pointerEvents: "none",
    },

    ".uploadIconWrap": {
      width: 48,
      height: 48,
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: alpha(accentColor, 0.1),
      color: accentColor,
      transition: "transform 0.2s ease, background-color 0.2s ease",
    },

    ".uploadText": {
      fontSize: "15px",
      fontWeight: 500,
      lineHeight: 1.4,
      color: theme.palette.text.primary,

      "@media (max-width: 599px)": {
        fontSize: "14px",
      },

      "& span": {
        color: theme.palette.primary.main,
        fontWeight: 600,
      },
    },

    ".uploadSubtext": {
      fontSize: "13px",
      fontWeight: 400,
      lineHeight: 1.4,
      color: theme.palette.text.secondary,
    },

    ".filePreviewRow": {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "12px",
      width: "100%",
    },

    ".fileInfo": {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      minWidth: 0,
      flex: 1,
      textAlign: "left",
    },

    ".fileIconWrap": {
      width: 42,
      height: 42,
      flexShrink: 0,
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: alpha(accentColor, 0.12),
      color: accentColor,
    },

    ".fileMeta": {
      minWidth: 0,
      flex: 1,
    },

    ".fileName": {
      fontSize: "14px",
      fontWeight: 600,
      color: theme.palette.text.primary,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },

    ".fileSize": {
      fontSize: "12px",
      color: theme.palette.text.secondary,
      marginTop: "2px",
    },

    ".removeFileBtn": {
      position: "relative",
      zIndex: 2,
      flexShrink: 0,
      color: theme.palette.text.secondary,
      backgroundColor: alpha(theme.palette.text.primary, 0.05),
      transition: "background-color 0.2s ease, color 0.2s ease",

      "&:hover": {
        backgroundColor: alpha(theme.palette.error.main, 0.12),
        color: theme.palette.error.main,
      },
    },

    ".uploadHelperText": {
      fontSize: "13px",
      marginLeft: "4px",
      marginTop: "6px",
      fontWeight: 500,
      lineHeight: 1.3,
      color: hasError ? theme.palette.error.main : theme.palette.text.secondary,
    },
  };
});
