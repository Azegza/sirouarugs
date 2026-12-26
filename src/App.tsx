import { SiteProvider } from './site';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Rugs from './pages/Rugs';
import RugPage from './pages/RugPage';
import Custom from './pages/Custom';
import { ArticlePage, Blog } from './pages/Blog';
import { About, Contact, NotFound, Privacy } from './pages/Info';
import type { Page, PageData } from './types';

function Content({ page }: { page: Page }) {
  switch (page.kind) {
    case 'home': return <Home {...page} />;
    case 'rugs': return <Rugs {...page} />;
    case 'rug': return <RugPage {...page} />;
    case 'custom': return <Custom />;
    case 'blog': return <Blog {...page} />;
    case 'article': return <ArticlePage {...page} />;
    case 'about': return <About />;
    case 'contact': return <Contact />;
    case 'privacy': return <Privacy />;
    case 'not-found': return <NotFound />;
  }
}

export default function App({ data }: { data: PageData }) {
  return (
    <SiteProvider value={data}>
      <div className="flex min-h-screen flex-col bg-ecru-wool font-sans text-charcoal">
        <Header />
        <main id="content" className="flex-grow"><Content page={data.page} /></main>
        <Footer />
      </div>
    </SiteProvider>
  );
}
