import { render, screen } from '@testing-library/react-native';
import { TamaguiProvider } from 'tamagui';

import { HintRow } from '@/components/hint-row';
import { tamaguiConfig } from '../tamagui.config';

describe('<HintRow />', () => {
  test('renders its title and hint', async () => {
    await render(
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <HintRow title="Test title" hint="Test hint" />
      </TamaguiProvider>,
    );

    expect(screen.getByText('Test title')).toBeTruthy();
    expect(screen.getByText('Test hint')).toBeTruthy();
  });
});
