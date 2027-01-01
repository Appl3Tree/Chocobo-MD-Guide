import { useEffect, useMemo, useRef, useState } from 'react';
import type { NavTabId } from '../../types/guide';
import { formatSpoilerText } from '../../lib/spoilerText';

export interface SearchDoc {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tab: NavTabId;
  stopId?: string;
  keywords: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  docs: SearchDoc[];
  spoilerSafe: boolean;
  onNavigate: (tab: NavTabId, stopId?: string) => void;
}

export function CommandPalette({ open, onClose, docs, spoilerSafe, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [extendedDocs, setExtendedDocs] = useState<SearchDoc[]>([]);
  const loadedExtRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const navigatedRef = useRef(false);

  useEffect(() => {
    if (!open || loadedExtRef.current) return;
    loadedExtRef.current = true;
    void Promise.all([
      import('../../data/jobsBuddiesData'),
      import('../../data/equipmentDungeonsData'),
    ])
      .then(([jbMod, eqMod]) => {
        const extra: SearchDoc[] = [];
        for (const c of jbMod.CHARACTER_BUDDIES_DATA) {
          extra.push({
            id: `search-${c.id}`,
            title: `${c.name} — Character Buddy (0 BP)`,
            subtitle: `${c.ability} (${c.spCost}) · ${c.unlock}`,
            category: 'CHARACTER BUDDY',
            tab: 'jobs-buddies',
            stopId: c.id,
            keywords: `${c.role} ${c.equipBonus} character buddy`,
          });
        }
        for (const fam of jbMod.MONSTER_FAMILIES_DATA) {
          extra.push({
            id: `search-${fam.id}`,
            title: `${fam.familyName} Family (${fam.members.length} Monsters)`,
            subtitle: fam.members.map((m) => m.name).join(', '),
            category: 'MONSTER FAMILY',
            tab: 'jobs-buddies',
            stopId: fam.id,
            keywords: `monster family through thick and thin ${fam.members.map((m) => `${m.name} ${m.locations}`).join(' ')}`,
          });
          for (const m of fam.members) {
            extra.push({
              id: `search-${m.id}`,
              title: `${m.name} (${fam.familyName})`,
              subtitle: `${m.ability} (${m.spCost}) · ${m.locations}`,
              category: 'MONSTER BUDDY',
              tab: 'jobs-buddies',
              stopId: m.id,
              keywords: `${fam.familyName} ${m.equipBonus} ${m.trickyNote ?? ''} monster buddy`,
            });
          }
        }
        for (const eb of jbMod.EXTRA_BOSS_BUDDIES_DATA) {
          extra.push({
            id: `search-${eb.id}`,
            title: `${eb.name} — Extra Boss Buddy (${eb.bpCost})`,
            subtitle: `${eb.ability} · ${eb.locations}`,
            category: 'BOSS BUDDY',
            tab: 'jobs-buddies',
            stopId: eb.id,
            keywords: `${eb.spCost} ${eb.equipBonus} extra boss buddy`,
          });
        }
        for (const d of jbMod.DLC_BUDDIES_DATA) {
          extra.push({
            id: `search-${d.id}`,
            title: `${d.name} (Optional DLC Buddy)`,
            subtitle: `${d.ability} (${d.spCost}) · ${d.sourceNote}`,
            category: 'DLC BUDDY',
            tab: 'jobs-buddies',
            stopId: d.id,
            keywords: 'dlc optional excluded from trophies',
          });
        }
        for (const t of eqMod.TALONS_CATALOG_DATA) {
          extra.push({
            id: `search-${t.id}`,
            title: `${t.name} (ATK ${t.baseAtk}, Max +${t.overhoneCap})`,
            subtitle: `Talon · ${t.maxSlots} Slots · Brand: ${t.innateBrand} · ${t.sources}`,
            category: 'TALON',
            tab: 'gear-forge',
            stopId: t.id,
            keywords: `${t.innateRustproof ? 'rustproof' : ''} talon`,
          });
        }
        for (const s of eqMod.SADDLES_CATALOG_DATA) {
          extra.push({
            id: `search-${s.id}`,
            title: `${s.name} (DEF ${s.baseDef}, Max +${s.overhoneCap})`,
            subtitle: `Saddle · ${s.maxSlots} Slots · Brand: ${s.innateBrand} · ${s.sources}`,
            category: 'SADDLE',
            tab: 'gear-forge',
            stopId: s.id,
            keywords: `${s.innateRustproof ? 'rustproof' : ''} saddle`,
          });
        }
        for (const c of eqMod.COLLARS_CATALOG_DATA) {
          extra.push({
            id: `search-${c.id}`,
            title: `${c.name}`,
            subtitle: `Collar · ${c.effect}`,
            category: 'COLLAR',
            tab: 'gear-forge',
            stopId: c.id,
            keywords: `${c.sources} ${c.warningNote ?? ''} collar`,
          });
        }
        for (const b of eqMod.TALON_BRANDS_DATA) {
          extra.push({
            id: `search-${b.id}`,
            title: `${b.name} (Talon Brand)`,
            subtitle: `${b.effect} · Source: ${b.sourceGear}`,
            category: 'TALON BRAND',
            tab: 'gear-forge',
            stopId: b.id,
            keywords: `${b.category} brand talon forge`,
          });
        }
        for (const b of eqMod.SADDLE_BRANDS_DATA) {
          extra.push({
            id: `search-${b.id}`,
            title: `${b.name} (Saddle Brand)`,
            subtitle: `${b.effect} · Source: ${b.sourceGear}`,
            category: 'SADDLE BRAND',
            tab: 'gear-forge',
            stopId: b.id,
            keywords: `${b.category} brand saddle forge`,
          });
        }
        setExtendedDocs(extra);
      })
      .catch(() => {
        loadedExtRef.current = false;
      });
  }, [open]);

  const mergedDocs = useMemo(() => {
    if (extendedDocs.length === 0) return docs;
    const extIds = new Set(extendedDocs.map((d) => d.id));
    return [...docs.filter((d) => !extIds.has(d.id)), ...extendedDocs];
  }, [docs, extendedDocs]);

  const results = useMemo(() => {
    if (!open) return [];
    const q = query.trim().toLowerCase();
    const visibleDocs = mergedDocs.map((d) => ({
      ...d,
      displayTitle: formatSpoilerText(d.title, spoilerSafe),
      displaySubtitle: formatSpoilerText(d.subtitle, spoilerSafe),
      searchable: formatSpoilerText(`${d.title} ${d.subtitle} ${d.category} ${d.keywords}`, spoilerSafe).toLowerCase(),
    }));
    if (!q) return visibleDocs.slice(0, 12);
    const terms = q.split(/\s+/).filter(Boolean);
    return visibleDocs.filter((d) => terms.every((t) => d.searchable.includes(t))).slice(0, 20);
  }, [mergedDocs, open, query, spoilerSafe]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, Math.max(0, results.length - 1)));
  }, [results.length]);

  useEffect(() => {
    if (!open || !results[activeIndex]) return;
    document.getElementById(`cmd-opt-${results[activeIndex].id}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open, results]);

  useEffect(() => {
    if (!open) return;
    navigatedRef.current = false;
    const prevFocus = document.activeElement as HTMLElement | null;
    inputRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (navigatedRef.current) {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      } else if (prevFocus && prevFocus.isConnected) {
        prevFocus.focus({ preventScroll: true });
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global Lostime Memory Codex search"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl max-h-[calc(100dvh-5rem)] flex flex-col rounded-2xl cmd-card shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] p-3">
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search Chocobo's Mystery Dungeon Every Buddy guide"
            aria-expanded={results.length > 0}
            aria-controls={results.length > 0 ? 'cmd-search-listbox' : undefined}
            aria-activedescendant={results[activeIndex] ? `cmd-opt-${results[activeIndex].id}` : undefined}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => Math.max(i - 1, 0));
              } else if (e.key === 'Enter' && results[activeIndex]) {
                e.preventDefault();
                const chosen = results[activeIndex];
                navigatedRef.current = true;
                onNavigate(chosen.tab, chosen.stopId);
                onClose();
              }
            }}
            placeholder="Search chapters, Memory Dungeons, jobs, buddies, gear, bosses, or trophies…"
            className="flex-1 rounded-lg px-3 py-2 text-sm cmd-input"
          />
          <button type="button" onClick={onClose} className="btn-secondary min-h-9 rounded-lg px-3 py-2 text-xs font-mono">
            ESC
          </button>
        </div>

        {results.length === 0 ? (
          <p className="p-6 text-center text-sm text-[var(--ink-muted)]" role="status">
            No matching Lostime Codex entries found.
          </p>
        ) : (
          <ul
            id="cmd-search-listbox"
            role="listbox"
            aria-label="Matching Chocobo's Mystery Dungeon guide entries"
            className="overflow-y-auto divide-y divide-[var(--border-subtle)] p-2 space-y-1"
          >
            {results.map((doc, idx) => (
              <li
                key={doc.id}
                id={`cmd-opt-${doc.id}`}
                role="option"
                aria-selected={idx === activeIndex}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  navigatedRef.current = true;
                  onNavigate(doc.tab, doc.stopId);
                  onClose();
                }}
                className={`cursor-pointer rounded-xl px-3 py-2.5 transition-all flex items-start justify-between gap-3 ${
                  idx === activeIndex ? 'bg-[var(--surface-elevated)]' : 'hover:bg-[var(--surface-elevated)]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">{doc.displayTitle}</p>
                  <p className="text-xs text-[var(--ink-secondary)] line-clamp-1">{doc.displaySubtitle}</p>
                </div>
                <span className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold cmd-badge-sky">
                  {doc.category}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
