import { alpha, Box, styled } from "@mui/material";

export const InterviewLobbyUIStyled = styled(Box)`
  width: 100%;
  min-height: 100dvh;
  padding: 28px 24px;
  overflow-x: hidden;
  background-color: ${({ theme }) =>
    theme.palette.customColors?.bgColor ?? theme.palette.background.default};
  background-image: ${({ theme }) => `
    radial-gradient(circle at 12% 10%, ${alpha(theme.palette.primary.main, 0.08)} 0%, transparent 40%),
    radial-gradient(circle at 88% 90%, ${alpha(theme.palette.secondary.main, 0.07)} 0%, transparent 40%)
  `};

  @media (max-width: 899px) {
    padding: 20px 16px;
  }

  @media (max-width: 599px) {
    padding: 16px 12px;
  }
`;
