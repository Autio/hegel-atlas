import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { resolveOmniboxQuery, type JumpResult } from '../engines/citationEngine';

interface OmniboxProps {
  placeholder?: string;
  compact?: boolean;
}

export const Omnibox: React.FC<OmniboxProps> = ({ placeholder, compact = false }) => {
  const { navigate, openPassage, t } = useAtlas();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const results = useMemo(() => resolveOmniboxQuery(query), [query]);

  // Global "/" or Cmd+K shortcut when not typing in another field
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (!isTyping && e.key === '/' && !compact) {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [compact]);

  // Close on outside click
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const execute = (item: JumpResult) => {
    setOpen(false);
    setQuery('');
    if (item.kind === 'passage' || item.kind === 'work') {
      openPassage(item.id, false);
    } else if (item.kind === 'lexicon') {
      navigate('lexicon', item.id);
    } else if (item.kind === 'synoptic') {
      navigate('synoptic', item.id);
    } else if (item.kind === 'system') {
      navigate('system', item.id);
    } else {
      navigate('search', item.id);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && e.key !== 'Escape') setOpen(true);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[selectedIndex] ?? results[0];
      if (target) execute(target);
      else if (query.trim()) navigate('search', query.trim());
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className="omnibox-wrap" style={compact ? { maxWidth: '24rem' } : undefined}>
      <div className="omnibox-input-row" style={compact ? { padding: '0.28rem 0.75rem' } : undefined}>
        <Search size={16} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
        <input
          ref={inputRef}
          type="search"
          className="omnibox-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={
            placeholder ??
            (compact
              ? t('Springen: GW 9:109, Enz § 88 Z…', 'Jump: GW 9:109, Enz § 88 Z…')
              : t(
                  'Werk, Begriff, GW 9:109, Enz § 88 Z, PR § 142',
                  'Work, concept, GW 9:109, Enz § 88 Z, PR § 142'
                ))
          }
          aria-label={t('Suchen oder zu Stelle springen', 'Search or jump to passage')}
        />
        {!compact && <span className="omnibox-kbd">⌘K</span>}
      </div>

      {open && results.length > 0 && (
        <div className="omnibox-dropdown" role="listbox">
          {results.map((item, idx) => (
            <button
              key={`${item.kind}-${item.id}`}
              type="button"
              role="option"
              aria-selected={idx === selectedIndex}
              className={`omnibox-item${idx === selectedIndex ? ' selected' : ''}`}
              onClick={() => execute(item)}
              onMouseEnter={() => setSelectedIndex(idx)}
            >
              <div>
                <div className="omnibox-item-title">{item.label}</div>
                <div className="omnibox-item-sub">{item.sublabel}</div>
              </div>
              <ArrowRight size={14} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
