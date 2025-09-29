import type { AppConfig } from './lib/types';

export const APP_CONFIG_DEFAULTS: AppConfig = {
  companyName: 'Medirevs',
  pageTitle: 'Dr. Reva',
  pageDescription: 'Medical AI Assistant for Healthcare Professionals and Patients',

  supportsChatInput: false,
  supportsVideoInput: false,
  supportsScreenShare: false,
  isPreConnectBufferEnabled: true,

  logo: '/lk-logo.png',
  accent: '#002cf2',
  logoDark: '/lk-logo.png',
  accentDark: '#1fd5f9',
  startButtonText: 'Start call',
};
