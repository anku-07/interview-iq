import { darkColors } from "@/colors";
import { alpha, Box, darken, lighten, styled } from "@mui/material";

export const InterviewRoomUIStyled = styled(Box)`
  --room-gutter: 28px;
  --room-padding: 24px;
  --room-background: ${darkColors.background};
  --room-border: ${darkColors.border};
  --room-surface: ${darkColors.paper};

  min-height: 100dvh;
  padding: var(--room-gutter);
  background: ${darken(darkColors.background, 0.35)};
  color: ${darkColors.textPrimary};
  color-scheme: dark;
`;

export const InterviewRoomContentStyled = styled(Box)`
  .roomFrame {
    display: flex;
    flex-direction: column;
    max-width: 1280px;
    min-height: calc(100dvh - 2 * var(--room-gutter));
    margin-inline: auto;
    overflow: hidden;
    border: 1px solid var(--room-border);
    border-radius: 24px;
    background: var(--room-background);
    box-shadow: ${({ theme }) => theme.shadows[3]};
  }

  svg [fill="#000000"] {
    fill: currentColor;
  }

  .headerBox {
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 16px var(--room-padding);
    border-bottom: 1px solid var(--room-border);
    background: var(--room-surface);

    .titleBox {
      flex-direction: row;
      align-items: center;
      gap: 12px;

      .robotIconBox {
        display: grid;
        flex: 0 0 44px;
        width: 44px;
        height: 44px;
        place-items: center;
        border-radius: 14px;
        background: ${alpha(darkColors.primary, 0.18)};
        color: ${darkColors.primary};
      }

      .robotIcon {
        width: 24px;
        height: 24px;
      }

      .interviewTitle {
        font-size: 24px;
        font-weight: 600;
        line-height: 1.2;
      }
    }

    .statusBox {
      flex-direction: row;
      align-items: center;
      gap: 12px;
      white-space: nowrap;

      .statusLabel {
        color: ${darkColors.textSecondary};
        font-size: 13px;
        font-weight: 400;
      }

      .statusTime {
        padding: 5px 10px;
        border-radius: 8px;
        background: ${alpha(darkColors.primary, 0.18)};
        color: ${darkColors.textPrimary};
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    }
  }

  .videoGridBox {
    display: flex;
    flex: 1;
    padding: var(--room-padding);

    .videoGrid {
      width: 100%;
      align-content: stretch;
    }

    .aiVideoColumn,
    .cameraVideoColumn {
      display: flex;
    }

    .aiVideoBox,
    .cameraVideoBox {
      position: relative;
      display: grid;
      flex: 1;
      min-height: 400px;
      place-items: center;
      overflow: hidden;
      padding: 24px 16px 60px;
      border: 1px solid ${alpha(darkColors.textPrimary, 0.12)};
      border-radius: 18px;
    }

    .aiVideoBox {
      background:
        radial-gradient(
            circle at 1px 1px,
            ${alpha(darkColors.textPrimary, 0.15)} 1px,
            transparent 1px
          )
          0 0 / 22px 22px,
        radial-gradient(
          ellipse at 50% 38%,
          ${alpha(darkColors.primary, 0.34)},
          transparent 68%
        ),
        ${darken(darkColors.background, 0.25)};

      .interviewerAvatar {
        position: relative;
        display: grid;
        width: 116px;
        aspect-ratio: 1;
        place-items: center;
        border: 1px solid ${alpha(darkColors.textPrimary, 0.42)};
        border-radius: 30%;
        background: linear-gradient(
          145deg,
          ${darken(darkColors.primary, 0.25)},
          ${darken(darkColors.secondary, 0.32)}
        );
        box-shadow: 0 14px 44px ${alpha(darkColors.background, 0.5)};

        &::before,
        &::after {
          position: absolute;
          inset: -18px;
          border: 1px solid ${alpha(darkColors.textPrimary, 0.22)};
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }

        &::after {
          inset: -36px;
          border-color: ${alpha(darkColors.textPrimary, 0.11)};
        }

        .interviewerIcon {
          width: 60px;
          height: 60px;
        }
      }
    }

    .cameraVideoBox {
      background: radial-gradient(
        ellipse at 50% 42%,
        var(--room-surface),
        ${darken(darkColors.background, 0.25)} 68%
      );

      .liveCameraVideo {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transform: scaleX(-1);
      }

      .cameraPlaceholder {
        align-items: center;
        gap: 12px;
        text-align: center;
      }

      .cameraPlaceholderIcon {
        display: grid;
        width: 68px;
        height: 68px;
        place-items: center;
        border: 1px solid ${alpha(darkColors.textPrimary, 0.16)};
        border-radius: 20px;
        background: ${alpha(darkColors.textPrimary, 0.07)};
        color: ${darkColors.textSecondary};
      }

      .cameraPreviewIcon {
        width: 28px;
        height: 28px;
      }

      .cameraPlaceholderText {
        color: ${darkColors.textSecondary};
        font-size: 14px;
        font-weight: 400;
      }
    }

    .participantLabel {
      position: absolute;
      z-index: 1;
      bottom: 14px;
      left: 14px;
      padding: 5px 10px;
      border: 1px solid ${alpha(darkColors.textPrimary, 0.16)};
      border-radius: 8px;
      background: ${alpha(darkColors.background, 0.72)};
      font-size: 13px;
      font-weight: 500;
    }
  }

  .actionBox {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 14px var(--room-padding);
    border-top: 1px solid var(--room-border);
    background: var(--room-surface);

    .controlGroup {
      display: flex;
      gap: 4px;
      padding: 4px;
      border: 1px solid var(--room-border);
      border-radius: 14px;
      background: var(--room-background);
    }

    .MuiIconButton-root {
      width: 44px;
      height: 44px;
      padding: 0;
      border-radius: 10px;
      color: inherit;

      &:hover {
        background: ${alpha(darkColors.primary, 0.18)};
        color: ${darkColors.textPrimary};
      }

      &:focus-visible {
        outline: 2px solid ${darkColors.primary};
        outline-offset: 2px;
      }
    }

    .callButton {
      width: 52px;
      color: ${darkColors.background};
      background: ${darkColors.error};

      &:hover {
        color: ${darkColors.background};
        background: ${lighten(darkColors.error, 0.15)};
      }

      .callIcon {
        transform: rotate(135deg);
      }
    }
  }

  ${({ theme }) => theme.breakpoints.down("md")} {
    --room-gutter: 20px;
    --room-padding: 20px;

    .roomFrame {
      min-height: 0;
    }

    .videoGridBox {
      .aiVideoBox,
      .cameraVideoBox {
        min-height: 280px;
      }

      .aiVideoBox .interviewerAvatar {
        width: 100px;

        .interviewerIcon {
          width: 52px;
          height: 52px;
        }
      }
    }
  }

  ${({ theme }) => theme.breakpoints.down("sm")} {
    --room-gutter: 12px;
    --room-padding: 14px;

    .roomFrame {
      border-radius: 18px;
    }

    .headerBox {
      padding-block: 12px;

      .titleBox .interviewTitle {
        font-size: 18px;
      }

      .statusBox {
        flex-direction: column;
        align-items: flex-end;
        gap: 3px;
      }
    }

    .videoGridBox {
      .aiVideoBox,
      .cameraVideoBox {
        min-height: 220px;
      }

      .aiVideoBox .interviewerAvatar {
        width: 86px;

        .interviewerIcon {
          width: 44px;
          height: 44px;
        }
      }
    }

    .actionBox {
      gap: 8px;

      .MuiIconButton-root {
        width: 40px;
        height: 40px;
      }

      .callButton {
        width: 48px;
      }
    }
  }
`;
