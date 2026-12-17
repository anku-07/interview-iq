import { alpha, Box, styled } from "@mui/material";

export const AuthWrapperStyled = styled(Box)`
  position: relative;
  overflow: hidden;
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  background-color: #07070e;

  @media (max-width: 599px) {
    padding: 16px 12px;
  }

  .contentBox {
    position: relative;
    z-index: 2;
    max-width: 460px;
    width: 100%;
    background-color: ${({ theme }) => theme.palette.background.paper};
    border: 1px solid ${({ theme }) => theme.palette.divider};
    border-radius: 16px;
    padding: 28px;
    box-shadow: ${({ theme }) =>
      `0 12px 32px -8px ${alpha(theme.palette.primary.main, 0.12)}, 0 4px 12px -4px ${alpha(theme.palette.common.black, 0.06)}`};

    @media (max-width: 599px) {
      padding: 20px 16px;
      border-radius: 14px;
    }

    .labelTxt {
      font-size: 14px;
      font-weight: 500;
      line-height: 1.4;
      color: ${({ theme }) => theme.palette.text.primary};
      margin-bottom: 6px;
    }
  }

  .authHeader {
    position: relative;
    z-index: 2;
    max-width: 460px;
    width: 100%;
    margin-bottom: 16px;
    text-align: center;

    .authTitle {
      font-size: 22px;
      font-weight: 700;
      line-height: 1.3;
      color: ${({ theme }) => theme.palette.text.primary};
    }

    .authSubtitle {
      font-size: 14px;
      font-weight: 400;
      line-height: 1.5;
      color: ${({ theme }) => theme.palette.text.secondary};
      margin-top: 4px;
    }
  }
`;
