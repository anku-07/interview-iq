'use client';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import { styled } from '@mui/material/styles';
import { mergeSlotProps, useForkRef } from '@mui/material/utils';
import { forwardRef, useState, type ReactNode } from 'react';

const InputWrap = styled(TextField)`
  .MuiInputBase-root {
    background-color: ${({ theme }) => theme.palette.common.white};
    border-radius: 8px;
    min-height: 60px;
    padding: 12px 24px;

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

    &.MuiInputBase-multiline {
      padding: 14px 24px;
      @media (max-width: 1599px) {
        padding: 12px 18px;
      }
      @media (max-width: 599px) {
        padding: 10px 16px;
      }
    }

    .MuiInputBase-input {
      font-size: 15px;
      color: ${({ theme }) => theme.palette.customColors?.dark ?? theme.palette.text.primary};
      padding: 0;
      @media (max-width: 599px) {
        font-size: 14px;
      }

      &::placeholder {
        color: rgba(5, 35, 74, 0.4) !important;
        opacity: 1;
        -webkit-text-fill-color: rgba(5, 35, 74, 0.4) !important;
      }

      &::-ms-input-placeholder {
        color: rgba(5, 35, 74, 0.4) !important;
        opacity: 1;
        -webkit-text-fill-color: rgba(5, 35, 74, 0.4) !important;
      }
    }

    .MuiInputAdornment-positionEnd {
      margin-left: 8px;

      .MuiIconButton-root {
        padding: 0;

        &.Mui-focusVisible {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }
      }
    }

    .MuiInputAdornment-positionStart {
      margin-right: 8px;
    }
  }

  .MuiFormHelperText-root {
    font-size: 13px;
    margin-left: 4px;
    margin-top: 6px;
    font-weight: 500;
    line-height: 1.3;

    &.Mui-error {
      color: ${({ theme }) => theme.palette.error.main};
    }
  }
`;

type InputFieldCommonProps = TextFieldProps & {
  isPassword?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
};

const InputFieldCommon = forwardRef<HTMLInputElement, InputFieldCommonProps>(
  ({ isPassword = false, startAdornment, endAdornment, slotProps, inputRef, type, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const mergedInputRef = useForkRef(ref, inputRef);

    const passwordToggle = isPassword ? (
      <IconButton
        type='button'
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        disabled={props.disabled}
        onClick={() => setShowPassword((visible) => !visible)}
        onMouseDown={(event) => event.preventDefault()}
        disableRipple
      >
        {showPassword ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    ) : null;

    return (
      <InputWrap
        fullWidth
        {...props}
        type={isPassword ? (showPassword ? 'text' : 'password') : type}
        inputRef={mergedInputRef}
        slotProps={{
          ...slotProps,
          input: mergeSlotProps(slotProps?.input, {
            startAdornment: startAdornment != null && (
              <InputAdornment position='start'>{startAdornment}</InputAdornment>
            ),
            endAdornment: (endAdornment != null || passwordToggle) && (
              <InputAdornment position='end'>
                {endAdornment}
                {passwordToggle}
              </InputAdornment>
            ),
          }),
        }}
      />
    );
  }
);

InputFieldCommon.displayName = 'InputFieldCommon';

export default InputFieldCommon;
