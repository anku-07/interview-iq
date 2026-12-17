"use client";

import { AuthWrapperStyled } from "@/styles/StyledComponents/AuthWrapperStyled";
import { Box, Typography } from "@mui/material";
import React from "react";
import InterferenceRibbons from "@/ui/InterferenceRibbons/InterferenceRibbons";

interface IAuthWrapperProps {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
}

const AuthWrapper = ({ children, title, subtitle }: IAuthWrapperProps) => {
  return (
    <AuthWrapperStyled>
      <InterferenceRibbons />
      {(title || subtitle) && (
        <Box className="authHeader">
          {title && <Typography className="authTitle">{title}</Typography>}
          {subtitle && (
            <Typography className="authSubtitle">{subtitle}</Typography>
          )}
        </Box>
      )}
      {children}
    </AuthWrapperStyled>
  );
};

export default AuthWrapper;
