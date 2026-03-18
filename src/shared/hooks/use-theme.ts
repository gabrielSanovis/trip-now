import { useContext } from 'react';
import { ThemeContext } from '@shared/theme/theme-context';

export const useTheme = () => {
  return useContext(ThemeContext);
};
