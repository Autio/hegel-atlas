import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AtlasProvider, useAtlas } from './context/AtlasContext';
import { TopNav } from './components/TopNav';
import { HomeView } from './views/HomeView';
import { ReaderView } from './views/ReaderView';
import { FullCorpusReaderView } from './views/FullCorpusReaderView';
import { SynopticView } from './views/SynopticView';
import { SystemAtlasView } from './views/SystemAtlasView';
import { TimelineView } from './views/TimelineView';
import { SearchView } from './views/SearchView';
import { LexiconView } from './views/LexiconView';
import { AskView } from './views/AskView';
import { NotesView } from './views/NotesView';
import { EditionView } from './views/EditionView';

const AtlasShell: React.FC = () => {
  const { view, toast } = useAtlas();

  return (
    <div className="app-shell">
      <TopNav />

      {view === 'home' && <HomeView />}
      {view === 'reader' && <ReaderView />}
      {view === 'volumes' && <FullCorpusReaderView />}
      {view === 'synoptic' && <SynopticView />}
      {view === 'system' && <SystemAtlasView />}
      {view === 'timeline' && <TimelineView />}
      {view === 'search' && <SearchView />}
      {view === 'lexicon' && <LexiconView />}
      {view === 'ask' && <AskView />}
      {view === 'notes' && <NotesView />}
      {view === 'edition' && <EditionView />}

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
