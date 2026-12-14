import type { PaletteMode, ThemeOptions } from '@mui/material/styles';
import { palette } from './_palette';

export const MuiThemeOptions = (mode: PaletteMode): ThemeOptions => {
  return {
    palette: palette(mode),
    typography: {
      fontFamily: 'var(--font-poppins), Arial, sans-serif',
      fontWeightLight: 300,
      fontSize: 18,
      h1: {
        fontSize: '76px',
        lineHeight: '1.3',
        fontWeight: '700',
        letterSpacing: '-2.4px',
        '@media(max-width:1599px)': {
          fontSize: '65px',
        },
        '@media(max-width:1399px)': {
          fontSize: '60px',
        },
        '@media(max-width:1199px)': {
          fontSize: '54px',
        },
        '@media(max-width: 899px)': {
          fontSize: '48px',
        },
        '@media(max-width:599px)': {
          fontSize: '36px',
        },
        '@media(max-width:390px)': {
          fontSize: '32px',
        },
      },
      h2: {
        fontSize: '50px',
        lineHeight: '1.3',
        fontWeight: '700',
        letterSpacing: '-2.4px',

        '@media(max-width:1899px)': {
          fontSize: '48px',
          letterSpacing: '-1.4px',
        },
        '@media(max-width:1599px)': {
          fontSize: '40px',
          letterSpacing: '-1.2px',
        },
        '@media(max-width:1399px)': {
          fontSize: '38px',
        },
        '@media(max-width:1199px)': {
          fontSize: '36px',
        },
        '@media(max-width: 899px)': {
          fontSize: '32px',
          letterSpacing: '-1.0px',
        },
        '@media(max-width:599px)': {
          fontSize: '26px',
          letterSpacing: '-0.4px',
        },
        '@media(max-width:390px)': {
          fontSize: '24px',
        },
      },
      h3: {
        fontSize: '28px',
        fontWeight: '600',

        '@media(max-width:1199px)': {
          fontSize: '24px',
        },
        '@media(max-width:599px)': {
          fontSize: '22px',
        },
      },
      h4: {
        fontSize: '25px',
        lineHeight: '1.3',
        fontWeight: '700',
      },
      h5: {
        fontSize: '22px',
        lineHeight: '1.4',
        fontWeight: '600',
      },
      h6: {
        fontSize: '18px',
        lineHeight: '1.5',
        fontWeight: '600',
      },
      body1: {
        fontWeight: 300,
        fontSize: '18px',
        lineHeight: '1.5em',
        '@media(max-width:1599px)': {
          fontSize: '16px',
        },
      },
      body2: {
        fontWeight: 300,
        fontSize: '18px',
        lineHeight: '1.5em',
        '@media(max-width:1599px)': {
          fontSize: '16px',
        },
      },
      caption: {
        fontSize: '14px',
        lineHeight: '1.5em',
      },
    },
    shadows: [
      'none',
      '0px 2px 4px 0px rgba(47, 43, 61, 0.12)',
      '0px 2px 6px 0px rgba(47, 43, 61, 0.14)',
      '0px 3px 8px 0px rgba(47, 43, 61, 0.14)',
      '0px 3px 9px 0px rgba(47, 43, 61, 0.15)',
      '0px 4px 10px 0px rgba(47, 43, 61, 0.15)',
      '0px 4px 11px 0px rgba(47, 43, 61, 0.16)',
      '0px 4px 18px 0px rgba(47, 43, 61, 0.1)',
      '0px 4px 13px 0px rgba(47, 43, 61, 0.18)',
      '0px 5px 14px 0px rgba(47, 43, 61, 0.18)',
      '0px 5px 15px 0px rgba(47, 43, 61, 0.2)',
      '0px 5px 16px 0px rgba(47, 43, 61, 0.2)',
      '0px 6px 17px 0px rgba(47, 43, 61, 0.22)',
      '0px 6px 18px 0px rgba(47, 43, 61, 0.22)',
      '0px 6px 19px 0px rgba(47, 43, 61, 0.24)',
      '0px 7px 20px 0px rgba(47, 43, 61, 0.24)',
      '0px 7px 21px 0px rgba(47, 43, 61, 0.26)',
      '0px 7px 22px 0px rgba(47, 43, 61, 0.26)',
      '0px 8px 23px 0px rgba(47, 43, 61, 0.28)',
      '0px 8px 24px 6px rgba(47, 43, 61, 0.28)',
      '0px 9px 25px 0px rgba(47, 43, 61, 0.3)',
      '0px 9px 26px 0px rgba(47, 43, 61, 0.32)',
      '0px 9px 27px 0px rgba(47, 43, 61, 0.32)',
      '0px 10px 28px 0px rgba(47, 43, 61, 0.34)',
      '0px 10px 30px 0px rgba(47, 43, 61, 0.34)',
    ],

    components: {
      MuiSkeleton: {
        defaultProps: {
          animation: 'wave',
        },
      },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => {
            return {
              borderRadius: '8px',
              boxShadow: `0px 4px 24px 0px ${theme.palette.background.paper}`,
            };
          },
        },
      },

      MuiMenuItem: {
        styleOverrides: {
          root: () => {
            return {
              '@media(max-width:899px)': {
                minHeight: '20px',
              },
            };
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            overflow: 'visible !important',
            filter: 'drop-shadow(0px 2px 8px rgba(0, 0, 0, 0.32))',
            marginTop: '6px',
            '@media(max-width:899px)': {
              marginTop: '0',
            },
          },
          list: () => {
            return {
              paddingTop: '4px',
              paddingBottom: '4px',
            };
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: ({ ownerState, theme }) => {
            const baseStyle = {
              minHeight: '58px',
              padding: '8px 28px !important',
              borderRadius: '12px',
              textTransform: 'none' as const,
              fontWeight: 400,
              fontSize: '18px',
              '@media(max-width:1899px)': {
                padding: '6px 24px !important',
                fontSize: '16px',
                minHeight: '50px',
                borderRadius: '10px',
              },
              '@media(max-width:1199px)': {
                minHeight: '48px',
              },
              '@media(max-width:599px)': {
                minHeight: '40px',
                fontSize: '14px',
              },
            };

            if (ownerState.variant === 'contained' && ownerState.color === 'primary') {
              return {
                ...baseStyle,
                background: theme.palette.primary.main,
                color: theme.palette.common.white,
                border: 'none',

                '&:hover': {
                  background: theme.palette.primary.light,
                  color: theme.palette.secondary.main,
                },
              };
            }

            if (ownerState.variant === 'contained' && ownerState.color === 'secondary') {
              return {
                ...baseStyle,
                background: theme.palette.customColors?.dark || '#05234A',
                color: theme.palette.common.white,
                border: 'none',

                '&:hover': {
                  background: theme.palette.primary.light,
                  color: theme.palette.common.black,
                },
              };
            }

            return baseStyle;
          },
        },
        defaultProps: {
          disableElevation: true,
        },
      },

      MuiBackdrop: {
        styleOverrides: {
          root: {
            // backdropFilter: "blur(4px)"
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: ({ theme }) => ({
            backgroundColor: theme?.palette?.primary.main,
          }),
        },
      },
    },
  };
};
