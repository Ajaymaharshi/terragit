/**
 * TerrapinGit site theme: Matcha's greens with a plain sans-serif for headings.
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {matchaTheme} from '@astryxdesign/theme-matcha/built';

export const terrapinTheme = defineTheme({
  extends: matchaTheme,
  name: 'terrapin',
  typography: {
    heading: {
      family: 'DM Sans',
      fallbacks:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    },
  },
});
