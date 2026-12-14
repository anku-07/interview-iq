import { AuthWrapperStyled } from "@/styles/StyledComponents/AuthWrapperStyled";
import React from "react";

interface IAuthWrapperProps {
  children?: React.ReactNode;
}

const AuthWrapper = ({ children }: IAuthWrapperProps) => {
  return <AuthWrapperStyled>{children}</AuthWrapperStyled>;
};

export default AuthWrapper;
