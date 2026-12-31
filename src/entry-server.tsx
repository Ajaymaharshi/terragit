import {renderToString} from 'react-dom/server';
import {Root} from './Root';

// Used only at build time by scripts/prerender.mjs.
export const render = () => renderToString(<Root />);
