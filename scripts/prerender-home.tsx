import { renderToStaticMarkup } from 'react-dom/server';
import { Landing } from '../src/components/Landing';

// The same marketing component is used by the browser, so SEO content stays in sync.
// No session, database, or demo-account data is included in the static output.
export function renderHome() {
  return renderToStaticMarkup(<Landing/>);
}
