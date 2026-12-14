import { darkColors } from "@/colors";
import { alpha, Box, darken, lighten, styled } from "@mui/material";

export const FeedBackUIStyled = styled(Box)`
  --feedback-padding: 28px;

  display: grid;
  min-height: 100dvh;
  place-items: center;
  padding: 28px;
  background: ${darken(darkColors.background, 0.35)};
  color: ${darkColors.textPrimary};
  color-scheme: dark;

  .feedbackFrame {
    width: 100%;
    max-width: 720px;
    overflow: hidden;
    border: 1px solid ${darkColors.border};
    border-radius: 24px;
    background: ${darkColors.background};
    box-shadow: ${({ theme }) => theme.shadows[6]};

    .feedbackHeader {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 20px var(--feedback-padding);
      border-bottom: 1px solid ${darkColors.border};
      background: ${darkColors.paper};

      .feedbackHeaderIcon {
        display: grid;
        flex: 0 0 48px;
        width: 48px;
        height: 48px;
        place-items: center;
        border-radius: 14px;
        background: ${alpha(darkColors.primary, 0.18)};
        color: ${darkColors.primary};
      }

      .feedbackTitle {
        font-size: 26px;
        font-weight: 600;
        line-height: 1.2;
      }
    }

    .feedbackContent {
      display: grid;
      gap: 20px;
      padding: var(--feedback-padding);

      .durationBox {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 16px;
        border: 1px solid ${darkColors.border};
        border-radius: 14px;
        background: ${darkColors.paper};

        .durationIcon {
          flex-shrink: 0;
          color: ${darkColors.primary};
        }

        .durationDetails {
          display: flex;
          flex: 1;
          flex-wrap: wrap;
          align-items: baseline;
          justify-content: space-between;
          gap: 4px 12px;
          margin: 0;
        }

        .durationLabel {
          font-size: 14px;
          font-weight: 500;
        }

        .durationValue {
          margin: 0;
          color: ${darkColors.textSecondary};
          font-size: 14px;
          font-weight: 400;
        }
      }

      .feedbackEmptyState {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        min-height: 224px;
        padding: 24px 16px;
        border: 1px dashed ${darkColors.border};
        border-radius: 18px;
        background: radial-gradient(
          ellipse at 50% 40%,
          ${alpha(darkColors.primary, 0.12)},
          transparent 68%
        );
        text-align: center;

        .emptyStateIconBox {
          display: grid;
          width: 56px;
          height: 56px;
          place-items: center;
          border: 1px solid ${darkColors.border};
          border-radius: 16px;
          background: ${darkColors.paper};
          color: ${darkColors.textSecondary};
        }

        .emptyStateTitle {
          font-size: 16px;
          font-weight: 500;
        }
      }
    }

    .feedbackActions {
      display: flex;
      justify-content: flex-end;
      padding: 16px var(--feedback-padding);
      border-top: 1px solid ${darkColors.border};
      background: ${darkColors.paper};

      .startAgainButton {
        min-height: 44px;
        border-radius: 10px;
        background: ${darkColors.primary};
        color: ${darkColors.background};
        font-size: 14px;
        font-weight: 600;

        &:hover {
          background: ${lighten(darkColors.primary, 0.15)};
        }

        &:focus-visible {
          outline: 2px solid ${darkColors.primary};
          outline-offset: 3px;
        }
      }
    }
  }

  ${({ theme }) => theme.breakpoints.down("sm")} {
    --feedback-padding: 16px;

    padding: 12px;

    .feedbackFrame {
      border-radius: 18px;

      .feedbackHeader {
        padding-block: 16px;

        .feedbackTitle {
          font-size: 20px;
        }
      }

      .feedbackContent {
        gap: 14px;

        .feedbackEmptyState {
          min-height: 176px;
        }
      }

      .feedbackActions .startAgainButton {
        width: 100%;
      }
    }
  }
`;
