import React, { Suspense, lazy } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AtlasProvider, useAtlas } from './context/AtlasContext';
import { TopNav } from './components/TopNav';
import { HomeView } from './views/HomeView';

const ReaderView = lazy(() => import('./views/ReaderView').then((m) => ({ default: m.ReaderView })));
const FullCorpusReaderView = lazy(() =>
  import('./views/FullCorpusReaderView').then((m) => ({ default: m.FullCorpusReaderView }))
);
const AutioGeminiView = lazy(() =>
  import('./views/AutioGeminiView').then((m) => ({ default: m.AutioGeminiView }))
);
const SynopticView = lazy(() => import('./views/SynopticView').then((m) => ({ default: m.SynopticView })));
const SystemAtlasView = lazy(() =>
  import('./views/SystemAtlasView').then((m) => ({ default: m.SystemAtlasView }))
);
const TimelineView = lazy(() => import('./views/TimelineView').then((m) => ({ default: m.TimelineView })));
const SearchView = lazy(() => import('./views/SearchView').then((m) => ({ default: m.SearchView })));
const LexiconView = lazy(() => import('./views/LexiconView').then((m) => ({ default: m.LexiconView })));
const AskView = lazy(() => import('./views/AskView').then((m) => ({ default: m.AskView })));
const NotesView = lazy(() => import('./views/NotesView').then((m) => ({ default: m.NotesView })));
const EditionView = lazy(() => import('./views/EditionView').then((m) => ({ default: m.EditionView })));

const AtlasShell: React.FC = () => {
  const { view, toast, t } = useAtlas();

  return (
    <div className="app-shell">
      <TopNav />

      <Suspense
        fallback={
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--ink-muted)' }}>
            {t('Lade Ansicht…', 'Loading view…')}
          </div>
        }
      >
        {view === 'home' && <HomeView />}
        {view === 'reader' && <ReaderView />}
        {view === 'volumes' && <FullCorpusReaderView />}
        {view === 'autio-gemini' && <AutioGeminiView />}
        {view === 'synoptic' && <SynopticView />}
        {view === 'system' && <SystemAtlasView />}
        {view === 'timeline' && <TimelineView />}
        {view === 'search' && <SearchView />}
        {view === 'lexicon' && <LexiconView />}
        {view === 'ask' && <AskView />}
        {view === 'notes' && <NotesView />}
        {view === 'edition' && <EditionView />}
      </Suspense>

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckCircle2 size={16} style={{ color: '#d8ad56', flexShrink: 0 }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AtlasProvider>
      <AtlasShell />
    </AtlasProvider>
  );
}

export default App;
