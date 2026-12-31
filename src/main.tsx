import {createRoot, hydrateRoot} from 'react-dom/client';
import {Root} from './Root';

const container = document.getElementById('root')!;

// Production HTML is prerendered (scripts/prerender.mjs); the dev server's is empty.
if (container.firstElementChild) {
  hydrateRoot(container, <Root />);
} else {
  createRoot(container).render(<Root />);
}
