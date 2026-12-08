import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { LanguageProvider } from '../src/context/LanguageContext';

const pages = import.meta.glob('../src/pages/*.jsx', { eager: true, import: 'default' });

export function renderPage(pathname, current) {
  const Page = pages[`../src/pages/${current.kind}.jsx`];
  return renderToString(
    <LanguageProvider>
      <App current={current} Page={Page} pathname={pathname} />
    </LanguageProvider>,
  );
}
