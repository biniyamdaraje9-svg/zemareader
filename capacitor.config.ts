import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.zemareader.app',
  appName: 'Zema Reader',
  webDir: 'dist',
  android: { allowMixedContent: false },
};

export default config;
