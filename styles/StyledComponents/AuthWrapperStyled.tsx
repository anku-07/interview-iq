import { Box, styled } from "@mui/material";

export const AuthWrapperStyled = styled(Box)`
  width: 100%;
  height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;


  .contentBox{
    max-width: 500px;
    width: 100%;
    border: 1px solid ${({theme}) => theme.palette.common.black};
    border-radius: 16px;
    padding: 20px;
    box-shadow: 2px 2px 10px rgba(0,0,0,0.5);
  }
`;
