import { ReactNode } from 'react';

declare module '@mui/material/styles' {
  interface Palette {
    customColors: {
      dark: string;
      main: string;
      light: string;
      bodyBg: string;
      trackBg: string;
      avatarBg: string;
      darkPaperBg: string;
      lightPaperBg: string;
      tableHeaderBg: string;
      placeText: string;
      color514C5F: string;
      tocBackground: string;
      tocHighlight: string;
      tocDivider: string;
        bgColor?:string;
    };
  }
  interface PaletteOptions {
    customColors?: {
      dark?: string;
      main?: string;
      light?: string;
      bodyBg?: string;
      trackBg?: string;
      avatarBg?: string;
      darkPaperBg?: string;
      lightPaperBg?: string;
      tableHeaderBg?: string;
      placeText?: string;
      color514C5F?: string;
      tocBackground?: string;
      tocHighlight?: string;
      tocDivider?: string;
      bgColor?:string;
    };
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    tonal: true;
  }
}

declare module '@mui/material/ButtonGroup' {
  interface ButtonGroupPropsVariantOverrides {
    tonal: true;
  }
}

export interface IOutdoorStrategyCard {
  title: string;
  description: string;
  icon?: ReactNode;
}

export interface IOutdoorStrategySectionProps {
  cards?: IOutdoorStrategyCard[];
  className?: string;
}

export interface IWhyOutdoorFeature {
  title: string;
  description: string;
  icon?: ReactNode;
}

export interface IWhyOutdoorAdvertisingSectionProps {
  title?: string;
  subtitle?: string;
  features?: IWhyOutdoorFeature[];
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export interface ICostEffectiveOutdoorCard {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface ICostEffectiveOutdoorSectionProps {
  title?: string;
  subtitle?: string;
  cards?: ICostEffectiveOutdoorCard[];
  className?: string;
}

export interface IAudienceInsightsFeature {
  title: string;
  description: string;
  icon?: ReactNode;
}

export interface IAudienceInsightsSectionProps {
  title?: string;
  subtitle?: string;
  features?: IAudienceInsightsFeature[];
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export interface IOutperformCompetitionSectionProps {
  title?: string;
  paragraph1?: string;
  paragraph2?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export interface IOutdoorGetStartedSectionProps {
  title?: string;
  subtitle?: string;
  img1?: string;
  img2?: string;
  alt1?: string;
  alt2?: string;
  className?: string;
}

export interface IMediaOutletsFeature {
  text: string;
  icon?: ReactNode;
}

export interface IMediaOutletsSectionProps {
  title?: string;
  features?: IMediaOutletsFeature[];
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export interface IMeasurePerformanceSectionProps {
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export interface ITechnologyCard {
  imageSrc: string;
  imageAlt: string;
}

export interface ITechnologyUsedSectionProps {
  title?: string;
  subtitle?: string;
  cards?: ITechnologyCard[];
  className?: string;
}

export interface ITrackResultsPerformanceCard {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface ITrackResultsPerformanceSectionProps {
  title?: string;
  subtitle?: string;
  cards?: ITrackResultsPerformanceCard[];
  className?: string;
}
