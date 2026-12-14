import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { PASSAGES_BY_ID } from '../data/corpus';
import type {
  ColorSchemeMode,
  HighlightColor,
  ReadingLang,
  ReaderTab,
  RouteView,
  TextLayer,
  TypographyProfile,
  UILang,
  UserBookmark,
  UserHighlight,
  UserNote,
} from '../types/hegel';

interface AtlasContextValue {
  view: RouteView;
  navigate: (view: RouteView, param?: string) => void;
  uiLang: UILang;
  setUiLang: (lang: UILang) => void;
  readingLang: ReadingLang;
  setReadingLang: (lang: ReadingLang) => void;
  profile: TypographyProfile;
  setProfile: (p: TypographyProfile) => void;
  colorScheme: ColorSchemeMode;
  setColorScheme: (c: ColorSchemeMode) => void;
  enabledLayers: Record<TextLayer, boolean>;
  toggleLayer: (layer: TextLayer) => void;

  // Multi-tab & split reader
  tabs: ReaderTab[];
  activeTabId: string;
  splitPassageId: string | null;
  openPassage: (passageId: string, newTab?: boolean) => void;
  openInSplitPane: (passageId: string) => void;
  closeSplitPane: () => void;
  setActiveTabId: (tabId: string) => void;
  closeTab: (tabId: string) => void;

  // Full-volume unabridged corpus reader state
  fullVolumeId: string;
  fullVolumePage: number;
  fullVolumeHighlight: string;
  openFullVolumePage: (volumeId: string, page: number, highlight?: string) => void;

  // Cross-view params
  searchInitialQuery: string;
  setSearchInitialQuery: (q: string) => void;
  selectedLexiconId: string | null;
  setSelectedLexiconId: (id: string | null) => void;
  selectedSynopticDataset:
    | 'wdl-1812-1832'
    | 'enz-1817-1827-1830'
    | 'herrschaft-knechtschaft'
    | 'kant-hegel'
    | 'autio-gemini-2026';
  setSelectedSynopticDataset: (
    ds:
      | 'wdl-1812-1832'
      | 'enz-1817-1827-1830'
      | 'herrschaft-knechtschaft'
      | 'kant-hegel'
      | 'autio-gemini-2026'
  ) => void;

  // User study persistence
  highlights: UserHighlight[];
  addHighlight: (hl: Omit<UserHighlight, 'id' | 'createdAt'>) => void;
  removeHighlight: (id: string) => void;
  notes: UserNote[];
  addNote: (note: Omit<UserNote, 'id' | 'createdAt'>) => void;
  removeNote: (id: string) => void;
  bookmarks: UserBookmark[];
  toggleBookmark: (bm: Omit<UserBookmark, 'createdAt'>) => void;

  // Helpers
  t: (de: string, en: string) => string;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

const STORAGE_KEYS = {
  colorScheme: 'hegel-atlas-color-scheme',
  profile: 'hegel-atlas-profile',
  uiLang: 'hegel-atlas-ui-lang',
  highlights: 'hegel-atlas-highlights',
  notes: 'hegel-atlas-notes',
  bookmarks: 'hegel-atlas-bookmarks',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const AtlasProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setView] = useState<RouteView>('home');
  const [uiLang, setUiLangState] = useState<UILang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.uiLang);
      return saved === 'en' ? 'en' : 'de';
    } catch {
      return 'de';
    }
  });
  const [readingLang, setReadingLang] = useState<ReadingLang>('parallel');
  const [profile, setProfileState] = useState<TypographyProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.profile);
      if (saved === 'historisch' || saved === 'barrierefrei') return saved;
    } catch {}
    return 'atlas';
  });
  const [colorScheme, setColorSchemeState] = useState<ColorSchemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.colorScheme);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    return 'system';
  });

  const [enabledLayers, setEnabledLayers] = useState<Record<TextLayer, boolean>>({
    haupttext: true,
    vorrede: true,
    anmerkung: true,
    zusatz: true,
  });

  const [tabs, setTabs] = useState<ReaderTab[]>([
    { id: 'tab-phg-hk-1', passageId: 'phg-hk-1', workId: 'phg' },
  ]);
  const [activeTabId, setActiveTabId] = useState<string>('tab-phg-hk-1');
  const [splitPassageId, setSplitPassageId] = useState<string | null>(null);

  const [fullVolumeId, setFullVolumeId] = useState<string>('phg-1807-de');
  const [fullVolumePage, setFullVolumePage] = useState<number>(1);
  const [fullVolumeHighlight, setFullVolumeHighlight] = useState<string>('');

  const [searchInitialQuery, setSearchInitialQuery] = useState<string>('');
  const [selectedLexiconId, setSelectedLexiconId] = useState<string | null>('aufhebung');
  const [selectedSynopticDataset, setSelectedSynopticDataset] = useState<
    | 'wdl-1812-1832'
    | 'enz-1817-1827-1830'
    | 'herrschaft-knechtschaft'
    | 'kant-hegel'
    | 'autio-gemini-2026'
  >('wdl-1812-1832');

  const [highlights, setHighlights] = useState<UserHighlight[]>(() =>
    loadJson(STORAGE_KEYS.highlights, [])
  );
  const [notes, setNotes] = useState<UserNote[]>(() => loadJson(STORAGE_KEYS.notes, []));
  const [bookmarks, setBookmarks] = useState<UserBookmark[]>(() =>
    loadJson(STORAGE_KEYS.bookmarks, [])
  );
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Privacy-first, cookie-free visitor count ping when deployed on Cloudflare Worker
  useEffect(() => {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return;
    }
    fetch('/api/hit', { method: 'POST' }).catch(() => {});
  }, []);

  // Apply typography profile & html lang
  useEffect(() => {
    document.documentElement.dataset.profile = profile;
    try {
      localStorage.setItem(STORAGE_KEYS.profile, profile);
    } catch {}
  }, [profile]);

  useEffect(() => {
    document.documentElement.lang = uiLang;
    try {
      localStorage.setItem(STORAGE_KEYS.uiLang, uiLang);
    } catch {}
  }, [uiLang]);

  // Apply color-scheme to <meta name="color-scheme"> per modern-web-guidance
  const applyColorSchemeMeta = useCallback((mode: ColorSchemeMode) => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = mode === 'system' ? 'light dark' : mode;
    }
  }, []);

  useEffect(() => {
    applyColorSchemeMeta(colorScheme);
    try {
      if (colorScheme === 'system') {
        localStorage.removeItem(STORAGE_KEYS.colorScheme);
      } else {
        localStorage.setItem(STORAGE_KEYS.colorScheme, colorScheme);
      }
    } catch {}
  }, [colorScheme, applyColorSchemeMeta]);

  // Sync color-scheme across browser tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.colorScheme) {
        const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system';
        setColorSchemeState(next);
        applyColorSchemeMeta(next);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [applyColorSchemeMeta]);

  // Persist user study items
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.highlights, JSON.stringify(highlights));
    } catch {}
  }, [highlights]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {}
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  const setUiLang = useCallback((l: UILang) => setUiLangState(l), []);
  const setProfile = useCallback((p: TypographyProfile) => setProfileState(p), []);
  const setColorScheme = useCallback((c: ColorSchemeMode) => setColorSchemeState(c), []);

  const toggleLayer = useCallback((layer: TextLayer) => {
    setEnabledLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  }, []);

  const openPassage = useCallback(
    (passageId: string, newTab = false) => {
      const passage = PASSAGES_BY_ID[passageId];
      if (!passage) return;
      setTabs((prev) => {
        const existing = prev.find((t) => t.passageId === passageId);
        if (existing && !newTab) {
          setActiveTabId(existing.id);
          return prev;
        }
        if (!newTab && prev.length > 0) {
          const updated = prev.map((t) =>
            t.id === activeTabId ? { ...t, passageId, workId: passage.workId } : t
          );
          return updated;
        }
        const id = `tab-${passageId}-${Date.now()}`;
        setActiveTabId(id);
        return [...prev, { id, passageId, workId: passage.workId }];
      });
      setView('reader');
      window.location.hash = `#/read/${passageId}`;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [activeTabId]
  );

  const openInSplitPane = useCallback((passageId: string) => {
    if (!PASSAGES_BY_ID[passageId]) return;
    setSplitPassageId(passageId);
    setView('reader');
  }, []);

  const closeSplitPane = useCallback(() => setSplitPassageId(null), []);

  const closeTab = useCallback(
    (tabId: string) => {
      setTabs((prev) => {
        if (prev.length <= 1) return prev;
        const filtered = prev.filter((t) => t.id !== tabId);
        if (activeTabId === tabId && filtered.length > 0) {
          setActiveTabId(filtered[filtered.length - 1].id);
        }
        return filtered;
      });
    },
    [activeTabId]
  );

  const openFullVolumePage = useCallback((volumeId: string, page: number, highlight = '') => {
    setFullVolumeId(volumeId);
    setFullVolumePage(Math.max(1, page));
    setFullVolumeHighlight(highlight);
    setView('volumes');
    window.location.hash = `#/volumes/${encodeURIComponent(volumeId)}/${page}`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigate = useCallback(
    (nextView: RouteView, param?: string) => {
      if (nextView === 'reader' && param && PASSAGES_BY_ID[param]) {
        openPassage(param, false);
        return;
      }
      if (nextView === 'search' && param !== undefined) {
        setSearchInitialQuery(param);
      }
      if (nextView === 'lexicon' && param) {
        setSelectedLexiconId(param);
      }
      if (
        nextView === 'synoptic' &&
        (param === 'wdl-1812-1832' ||
          param === 'enz-1817-1827-1830' ||
          param === 'herrschaft-knechtschaft' ||
          param === 'kant-hegel' ||
          param === 'autio-gemini-2026')
      ) {
        setSelectedSynopticDataset(param);
      }
      setView(nextView);
      window.location.hash = param ? `#/${nextView}/${encodeURIComponent(param)}` : `#/${nextView}`;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [openPassage]
  );

  // Hash routing sync on initial load & back/forward
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) return;
      const [seg, rawParam, rawSub] = hash.split('/');
      const param = rawParam ? decodeURIComponent(rawParam) : undefined;
      if (seg === 'read' && param && PASSAGES_BY_ID[param]) {
        openPassage(param, false);
      } else if (seg === 'volumes') {
        if (param) setFullVolumeId(param);
        if (rawSub && !Number.isNaN(Number(rawSub))) setFullVolumePage(Number(rawSub));
        setView('volumes');
      } else if (
        seg === 'home' ||
        seg === 'reader' ||
        seg === 'autio-gemini' ||
        seg === 'synoptic' ||
        seg === 'system' ||
        seg === 'timeline' ||
        seg === 'search' ||
        seg === 'lexicon' ||
        seg === 'ask' ||
        seg === 'notes' ||
        seg === 'edition'
      ) {
        setView(seg);
        if (seg === 'lexicon' && param) setSelectedLexiconId(param);
        if (seg === 'search' && param) setSearchInitialQuery(param);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [openPassage]);

  const addHighlight = useCallback(
    (hl: Omit<UserHighlight, 'id' | 'createdAt'>) => {
      const next: UserHighlight = { ...hl, id: `hl-${Date.now()}`, createdAt: Date.now() };
      setHighlights((prev) => [next, ...prev]);
      showToast(uiLang === 'de' ? 'Stelle markiert' : 'Passage highlighted');
    },
    [showToast, uiLang]
  );

  const removeHighlight = useCallback((id: string) => {
    setHighlights((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const addNote = useCallback(
    (note: Omit<UserNote, 'id' | 'createdAt'>) => {
      const next: UserNote = { ...note, id: `note-${Date.now()}`, createdAt: Date.now() };
      setNotes((prev) => [next, ...prev]);
      showToast(uiLang === 'de' ? 'Notiz gespeichert' : 'Note saved');
    },
    [showToast, uiLang]
  );

  const removeNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const toggleBookmark = useCallback(
    (bm: Omit<UserBookmark, 'createdAt'>) => {
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.passageId === bm.passageId);
        if (exists) {
          showToast(uiLang === 'de' ? 'Lesezeichen entfernt' : 'Bookmark removed');
          return prev.filter((b) => b.passageId !== bm.passageId);
        }
        showToast(uiLang === 'de' ? 'Lesezeichen gesetzt' : 'Bookmarked');
        return [{ ...bm, createdAt: Date.now() }, ...prev];
      });
    },
    [showToast, uiLang]
  );

  const t = useCallback((de: string, en: string) => (uiLang === 'de' ? de : en), [uiLang]);

  return (
    <AtlasContext.Provider
      value={{
        view,
        navigate,
        uiLang,
        setUiLang,
        readingLang,
        setReadingLang,
        profile,
        setProfile,
        colorScheme,
        setColorScheme,
        enabledLayers,
        toggleLayer,
        tabs,
        activeTabId,
        splitPassageId,
        openPassage,
        openInSplitPane,
        closeSplitPane,
        setActiveTabId,
        closeTab,
        fullVolumeId,
        fullVolumePage,
        fullVolumeHighlight,
        openFullVolumePage,
        searchInitialQuery,
        setSearchInitialQuery,
        selectedLexiconId,
        setSelectedLexiconId,
        selectedSynopticDataset,
        setSelectedSynopticDataset,
        highlights,
        addHighlight,
        removeHighlight,
        notes,
        addNote,
        removeNote,
        bookmarks,
        toggleBookmark,
        t,
        toast,
        showToast,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
};

export function useAtlas(): AtlasContextValue {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error('useAtlas must be used inside AtlasProvider');
  return ctx;
}

export const HIGHLIGHT_COLORS: Array<{ id: HighlightColor; labelDe: string; labelEn: string }> = [
  { id: 'gold', labelDe: 'Gold', labelEn: 'Gold' },
  { id: 'prussian', labelDe: 'Preußischblau', labelEn: 'Prussian Blue' },
  { id: 'terracotta', labelDe: 'Terrakotta', labelEn: 'Terracotta' },
  { id: 'sage', labelDe: 'Salbei', labelEn: 'Sage' },
];
