import { defaultConfig } from '@tamagui/config/v5';
import { createTamagui } from 'tamagui';

import { Colors, Spacing } from './src/constants/design-tokens';

const themes = {
  ...defaultConfig.themes,
  light: {
    ...defaultConfig.themes.light,
    background: Colors.light.background,
    color: Colors.light.text,
    backgroundElement: Colors.light.backgroundElement,
    backgroundSelected: Colors.light.backgroundSelected,
    textSecondary: Colors.light.textSecondary,
  },
  dark: {
    ...defaultConfig.themes.dark,
    background: Colors.dark.background,
    color: Colors.dark.text,
    backgroundElement: Colors.dark.backgroundElement,
    backgroundSelected: Colors.dark.backgroundSelected,
    textSecondary: Colors.dark.textSecondary,
  },
};

export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  themes,
  tokens: {
    ...defaultConfig.tokens,
    space: {
      ...defaultConfig.tokens.space,
      ...Spacing,
    },
  },
});

export type AppTamaguiConfig = typeof tamaguiConfig;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppTamaguiConfig {}
}

export default tamaguiConfig;
