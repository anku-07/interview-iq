import { darkColors } from "@/colors";
import { alpha, Box, darken, styled } from "@mui/material";

export const InterviewLobbyContentStyled = styled(Box)`
  max-width: 1200px;
  width: 100%;
  margin-inline: auto;

  .lobbyFrame {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 28px;
    border-radius: 24px;
    border: 1px solid ${({ theme }) => theme.palette.divider};
    background-color: ${({ theme }) => theme.palette.background.paper};
    box-shadow: ${({ theme }) =>
      `0 12px 36px -12px ${alpha(theme.palette.primary.main, 0.12)}, 0 4px 16px -4px ${alpha(theme.palette.common.black, 0.06)}`};

    @media (max-width: 899px) {
      padding: 20px;
      gap: 20px;
      border-radius: 20px;
    }

    @media (max-width: 599px) {
      padding: 16px;
      gap: 16px;
      border-radius: 16px;
    }
  }

  .lobbyHeader {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 20px;
    border-bottom: 1px solid ${({ theme }) => theme.palette.divider};

    @media (max-width: 767px) {
      flex-direction: column;
      align-items: flex-start;
      padding-bottom: 16px;
    }

    .brandGroup {
      display: flex;
      align-items: center;
      gap: 14px;

      .brandIconBox {
        display: grid;
        flex: 0 0 46px;
        width: 46px;
        height: 46px;
        place-items: center;
        border-radius: 14px;
        background-color: ${({ theme }) =>
          alpha(theme.palette.primary.main, 0.12)};
        color: ${({ theme }) => theme.palette.primary.main};

        .brandIcon {
          width: 24px;
          height: 24px;
        }
      }

      .brandTextGroup {
        .brandName {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.4px;
          text-transform: uppercase;
          color: ${({ theme }) => theme.palette.primary.main};
        }

        .lobbyTitle {
          font-size: 22px;
          font-weight: 700;
          line-height: 1.25;
          color: ${({ theme }) => theme.palette.text.primary};

          @media (max-width: 599px) {
            font-size: 19px;
          }
        }
      }
    }

    .headerInstruction {
      font-size: 14px;
      font-weight: 400;
      line-height: 1.5;
      color: ${({ theme }) => theme.palette.text.secondary};
      max-width: 420px;
      text-align: right;

      @media (max-width: 767px) {
        text-align: left;
        max-width: 100%;
      }
    }
  }

  .lobbyMainGrid {
    align-items: stretch;
  }

  .previewColumn {
    display: flex;
  }

  .cameraPreviewCard {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 430px;
    padding: 24px 20px 76px;
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid ${alpha(darkColors.textPrimary, 0.14)};
    background:
      radial-gradient(
        ellipse at 50% 38%,
        ${alpha(darkColors.primary, 0.24)},
        transparent 68%
      ),
      radial-gradient(
        circle at 50% 45%,
        ${darkColors.paper},
        ${darken(darkColors.background, 0.3)} 75%
      );
    color: ${darkColors.textPrimary};

    @media (max-width: 899px) {
      min-height: 340px;
    }

    @media (max-width: 599px) {
      min-height: 290px;
      border-radius: 16px;
      padding: 20px 14px 72px;
    }

    .liveCameraVideo {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: scaleX(-1);
    }

    .previewStatusPill {
      position: absolute;
      top: 16px;
      left: 16px;
      z-index: 2;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid ${alpha(darkColors.textPrimary, 0.14)};
      background-color: ${alpha(darkColors.background, 0.72)};
      backdrop-filter: blur(8px);

      .statusDot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: ${darkColors.success};
        box-shadow: 0 0 0 3px ${alpha(darkColors.success, 0.22)};

        &.isWarning {
          background-color: ${darkColors.warning};
          box-shadow: 0 0 0 3px ${alpha(darkColors.warning, 0.22)};
        }

        &.isError {
          background-color: ${darkColors.error};
          box-shadow: 0 0 0 3px ${alpha(darkColors.error, 0.22)};
        }
      }

      .statusText {
        font-size: 12px;
        font-weight: 500;
        color: ${darkColors.textPrimary};
      }
    }

    .avatarPlaceholderBox {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      text-align: center;

      .candidateAvatar {
        width: 104px;
        height: 104px;
        font-size: 36px;
        font-weight: 700;
        color: ${darkColors.textPrimary};
        background: linear-gradient(
          145deg,
          ${darken(darkColors.primary, 0.18)},
          ${darken(darkColors.secondary, 0.22)}
        );
        border: 2px solid ${alpha(darkColors.textPrimary, 0.28)};
        box-shadow: 0 14px 36px ${alpha(darkColors.background, 0.55)};

        @media (max-width: 599px) {
          width: 84px;
          height: 84px;
          font-size: 28px;
        }
      }

      .previewPlaceholderTitle {
        font-size: 15px;
        font-weight: 500;
        color: ${darkColors.textPrimary};
      }

      .previewPlaceholderSubtext {
        font-size: 13px;
        color: ${darkColors.textSecondary};
      }
    }

    .candidateNameBadge {
      position: absolute;
      bottom: 16px;
      left: 16px;
      z-index: 2;
      padding: 6px 12px;
      border-radius: 10px;
      border: 1px solid ${alpha(darkColors.textPrimary, 0.14)};
      background-color: ${alpha(darkColors.background, 0.72)};
      backdrop-filter: blur(8px);
      font-size: 13px;
      font-weight: 500;
      color: ${darkColors.textPrimary};
      max-width: calc(100% - 148px);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .previewControlsBar {
      position: absolute;
      bottom: 14px;
      right: 16px;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 10px;

      .previewControlBtn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 1px solid ${alpha(darkColors.textPrimary, 0.2)};
        background-color: ${alpha(darkColors.paper, 0.85)};
        color: ${darkColors.textPrimary};
        backdrop-filter: blur(8px);
        transition:
          background-color 0.2s ease,
          border-color 0.2s ease,
          transform 0.2s ease;

        &:hover:not(:disabled) {
          background-color: ${alpha(darkColors.primary, 0.25)};
          border-color: ${alpha(darkColors.primary, 0.6)};
          transform: translateY(-1px);
        }

        &.isOff {
          background-color: ${alpha(darkColors.error, 0.88)};
          border-color: ${darkColors.error};
          color: ${darkColors.common.white};

          &:hover:not(:disabled) {
            background-color: ${darkColors.error};
            border-color: ${darkColors.error};
          }
        }

        &.Mui-disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .controlIcon {
          width: 20px;
          height: 20px;
        }
      }
    }
  }

  .infoColumn {
    display: flex;
  }

  .infoPanel {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
    width: 100%;
    padding: 24px;
    border-radius: 20px;
    border: 1px solid ${({ theme }) => theme.palette.divider};
    background-color: ${({ theme }) =>
      theme.palette.mode === "light"
        ? alpha(theme.palette.primary.main, 0.025)
        : alpha(theme.palette.common.white, 0.02)};

    @media (max-width: 599px) {
      padding: 18px 16px;
      border-radius: 16px;
      gap: 16px;
    }

    .infoHeader {
      .readyHeading {
        font-size: 22px;
        font-weight: 700;
        line-height: 1.3;
        color: ${({ theme }) => theme.palette.text.primary};

        @media (max-width: 599px) {
          font-size: 19px;
        }
      }

      .readySubtext {
        margin-top: 6px;
        font-size: 14px;
        font-weight: 400;
        line-height: 1.5;
        color: ${({ theme }) => theme.palette.text.secondary};
      }
    }

    .detailsCard {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 16px;
      border-radius: 14px;
      border: 1px solid ${({ theme }) => theme.palette.divider};
      background-color: ${({ theme }) => theme.palette.background.paper};

      .detailRow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;

        .detailLabel {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: ${({ theme }) => theme.palette.text.secondary};
        }

        .detailValue {
          font-size: 14px;
          font-weight: 600;
          color: ${({ theme }) => theme.palette.text.primary};
          text-align: right;
        }

        .verifiedChip {
          font-size: 12px;
          font-weight: 600;
          height: 26px;
          color: ${({ theme }) => theme.palette.success.main};
          background-color: ${({ theme }) =>
            alpha(theme.palette.success.main, 0.12)};
          border: 1px solid
            ${({ theme }) => alpha(theme.palette.success.main, 0.28)};
        }
      }
    }

    .readinessList {
      display: flex;
      flex-direction: column;
      gap: 10px;

      .readinessItem {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 14px;
        border-radius: 12px;
        border: 1px solid ${({ theme }) => theme.palette.divider};
        background-color: ${({ theme }) => theme.palette.background.paper};

        .readinessLeft {
          display: flex;
          align-items: center;
          gap: 10px;

          .readinessIconWrap {
            display: grid;
            place-items: center;
            width: 32px;
            height: 32px;
            border-radius: 8px;
            background-color: ${({ theme }) =>
              alpha(theme.palette.primary.main, 0.1)};
            color: ${({ theme }) => theme.palette.primary.main};
          }

          .readinessTitle {
            font-size: 14px;
            font-weight: 500;
            color: ${({ theme }) => theme.palette.text.primary};
          }
        }

        .readinessStatus {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: ${({ theme }) => theme.palette.success.main};

          &.isWarning {
            color: ${({ theme }) => theme.palette.warning.main};
          }

          &.isError {
            color: ${({ theme }) => theme.palette.error.main};
          }

          &.isMuted {
            color: ${({ theme }) => theme.palette.text.secondary};
          }
        }
      }
    }

    .startActionBox {
      .startButton {
        width: 100%;
      }
    }
  }

  .lobbyFooter {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    padding: 14px 18px;
    border-radius: 14px;
    border: 1px solid ${({ theme }) => theme.palette.divider};
    background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.04)};

    .footerTip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 400;
      line-height: 1.45;
      color: ${({ theme }) => theme.palette.text.secondary};

      .footerIcon {
        flex-shrink: 0;
        color: ${({ theme }) => theme.palette.primary.main};
      }
    }
  }
`;
