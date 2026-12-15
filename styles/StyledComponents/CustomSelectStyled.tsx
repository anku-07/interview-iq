import { Select, styled } from "@mui/material";

export const CustomSelectStyled = styled(Select)`
  width: 100%;
  background-color: ${({ theme }) => theme.palette.common.white};
  border-radius: 8px;
  min-height: 60px;
  padding: 12px 24px;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  @media (max-width: 1899px) {
    min-height: 50px;
    padding: 10px 20px;
  }

  @media (max-width: 1599px) {
    min-height: 48px;
    padding: 8px 18px;
  }

  @media (max-width: 599px) {
    min-height: 44px;
    padding: 8px 16px;
  }

  .MuiSelect-select {
    display: flex;
    align-items: center;
    padding: 0 32px 0 0 !important;
    font-size: 15px;
    line-height: 1.5;
    color: ${({ theme }) =>
      theme.palette.customColors?.dark ?? theme.palette.text.primary};

    @media (max-width: 599px) {
      font-size: 14px;
    }

    &[aria-expanded="true"] {
      color: ${({ theme }) =>
        theme.palette.customColors?.dark ?? theme.palette.text.primary};
    }
  }

  .MuiSelect-icon {
    right: 20px;
    color: ${({ theme }) =>
      theme.palette.customColors?.dark ?? theme.palette.text.primary};
    transition:
      transform 0.2s ease,
      color 0.2s ease;

    @media (max-width: 1599px) {
      right: 16px;
    }

    @media (max-width: 599px) {
      right: 12px;
    }

    &.MuiSelect-iconOpen {
      transform: rotate(180deg);
      color: ${({ theme }) => theme.palette.primary.main};
    }
  }

  .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) => theme.palette.divider};
    transition: border-color 0.2s ease;
  }

  &:hover .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) =>
      theme.palette.customColors?.dark ?? theme.palette.text.primary};
  }

  &.Mui-focused .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) => theme.palette.primary.main};
    border-width: 1.5px;
  }

  &.Mui-error .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) => theme.palette.error.main};
  }

  &.Mui-disabled {
    background-color: ${({ theme }) => theme.palette.action.disabledBackground};
    cursor: not-allowed;

    .MuiSelect-select {
      color: ${({ theme }) => theme.palette.text.disabled};
      -webkit-text-fill-color: ${({ theme }) => theme.palette.text.disabled};
    }

    .MuiSelect-icon {
      color: ${({ theme }) => theme.palette.text.disabled};
    }
  }
`;
