import {StrictMode} from 'react';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';
import App from './App';

export function Root() {
  return (
    <StrictMode>
      <Theme theme={themes[defaultThemeSlug]}>
        <App />
      </Theme>
    </StrictMode>
  );
}
