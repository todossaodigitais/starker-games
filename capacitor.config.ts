import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.starkergames.app',
  appName: 'STARKER GAMES',
  webDir: 'dist',
  backgroundColor: '#0A183D',
  android: {
    allowMixedContent: false,
    backgroundColor: '#0A183D',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#0A183D',
      showSpinner: false,
    },
  },
};

export default config;
