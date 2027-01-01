import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ArcId, CompanionState, NavTabId } from './types/guide';
import {
  ARC_META,
  COMPANION_STORAGE_KEY,
  GUIDE_SUBTITLE,
  GUIDE_TITLE,
  NAV_TABS,
} from './data/guideMeta';
import { ALL_TRACKABLES, TRACKABLE_LABELS } from './data/trackables';
import { OPTIONAL_MEMORIES_DATA, WALKTHROUGH_STOPS } from './data/walkthroughData';
import { useGuideProgress } from './hooks/useGuideProgress';
import { computeProgress } from './lib/progressAndGate';
import { formatSpoilerText } from './lib/spoilerText';
import { AuthSyncModal } from './components/ui/AuthSyncModal';
import { SyncConflictModal } from './components/ui/SyncConflictModal';
import { CommandPalette, type SearchDoc } from './components/ui/CommandPalette';
import { HubView } from './components/views/HubView';
import { WalkthroughView } from './components/views/WalkthroughView';
import { JobsBuddiesView } from './components/views/JobsBuddiesView';
import { GearForgeView } from './components/views/GearForgeView';
import { SuperbossesView } from './components/views/SuperbossesView';
import { TrophiesView } from './components/views/TrophiesView';
import { NotesView } from './components/views/NotesView';

const DEFAULT_COMPANION: CompanionState = {
  activeTab: 'hub',
  activeArcFilter: 'all',
  showOnlyKeyUnlocks: false,
};

function loadCompanion(): CompanionState {
  try {
    const raw = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (!raw) return DEFAULT_COMPANION;
    const parsed = JSON.parse(raw) as Partial<CompanionState>;
    const validTab = NAV_TABS.some((t) => t.id === parsed.activeTab)
      ? (parsed.activeTab as NavTabId)
      : 'hub';
    const validFilter =
      parsed.activeArcFilter === 'all' || ARC_META.some((a) => a.id === parsed.activeArcFilter)
        ? (parsed.activeArcFilter as ArcId | 'all')
        : 'all';
    return {
      activeTab: validTab,
      activeArcFilter: validFilter,
      showOnlyKeyUnlocks: Boolean(parsed.showOnlyKeyUnlocks),
    };
  } catch {
    return DEFAULT_COMPANION;
  }
}

const STATIC_SEARCH_DOCS: SearchDoc[] = [
  {
    id: 'search-superbosses',
    title: 'Superboss Tactics, Hard Mode & Safe Hero X Stealing',
    subtitle: 'Reaper (1 Buddy Point), Dungeon Hero X, 99F/450F Dragon, 49F/499F Weapon, Rift 5F, Hard Mode rules & version differences',
    category: 'SUPERBOSSES',
    tab: 'superbosses',
    keywords: 'reaper mog beam x shoplift thief memory hard mode wii ds pop-up duel romantic phrases 2p co-op alexander magicite',
  },
  {
    id: 'search-forge-brands',
    title: 'Freja’s Forge (+99 Cap), ALL Brand Fusion & 7-Slot No-Stun Builds',
    subtitle: 'Only 3 items reach +99 · Dungeon Shop Trap 100% safe overhone · Ribbon Stun quirk · No Drain Brand',
    category: 'FORGE & GEAR',
    tab: 'gear-forge',
    keywords: 'overhone +99 all brand six elements no-stun ribbon collar irma volg polishing cream rustproof gold innate erase',
  },
  {
    id: 'search-pain-for-gain',
    title: 'Pain for Gain (JP/Gil Farm), Endless 250F EXP & 34 PS4 Trophies',
    subtitle: '150/300/1,000 JP + 20k Gil/run · Abandoned Train Dungeon Master quirk · Watch Your Step trap quirk · Blessed Rosary',
    category: 'TROPHIES & FARM',
    tab: 'trophies',
    keywords: 'pain for gain jp gil exp 250f 300f dungeon master abandoned train letter from everyone watch your step blessed rosary birdinator',
  },
  {
    id: 'search-journal',
    title: 'Lostime Journal — Run Status, Notes & Backup Files',
    subtitle: 'Track your active Job, Buddy, Talon/Saddle upgrades, Endless floor, notes, backup files & Cloud Sync',
    category: 'JOURNAL',
    tab: 'notes',
    keywords: 'notes journal run status backup export import save load cloud sync reset',
  },
];

export default function App() {
  const {
    state,
    user,
    syncStatus,
    syncError,
    conflict,
    isFirebaseConfigured,
    toggleItem,
    setTheme,
    setPlatformMode,
    setGuideMode,
    setSpoilerSafe,
    setNotes,
    setLastVisitedStop,
    replaceState,
    resetProgress,
    resolveConflict,
    forcePushCloud,
    ensureAuthSubscribed,
  } = useGuideProgress();

  const [companion, setCompanion] = useState<CompanionState>(loadCompanion);
  const [focusTarget, setFocusTarget] = useState<{ id: string; seq: number } | undefined>(undefined);
  const [authOpen, setAuthOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openAuthModal = useCallback(() => {
    ensureAuthSubscribed();
    setPaletteOpen(false);
    setAuthOpen(true);
  }, [ensureAuthSubscribed]);

  useEffect(() => {
    if (conflict) {
      setAuthOpen(false);
      setPaletteOpen(false);
    }
  }, [conflict]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPANION_STORAGE_KEY, JSON.stringify(companion));
    } catch {
      // Ignore storage errors
    }
  }, [companion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (conflict) return;
        setAuthOpen(false);
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  const progress = useMemo(() => computeProgress(state.checked), [state.checked]);

  const searchDocs = useMemo<SearchDoc[]>(() => {
    const docs: SearchDoc[] = [...STATIC_SEARCH_DOCS];
    for (const stop of WALKTHROUGH_STOPS) {
      docs.push({
        id: `search-${stop.id}`,
        title: stop.spoilerTitle ? `${stop.order}. ${stop.spoilerTitle}` : `${stop.order}. ${stop.title}`,
        subtitle: `${stop.arcLabel} · ${stop.floorsAndRules} — ${stop.summary}`,
        category: 'Walkthrough',
        tab: 'walkthrough',
        stopId: stop.id,
        keywords: `${stop.arcId} ${stop.importantNote ?? ''} ${stop.steps.join(' ')} ${stop.pickups.map((p) => p.name).join(' ')}`,
      });
    }
    for (const m of OPTIONAL_MEMORIES_DATA) {
      docs.push({
        id: `search-${m.id}`,
        title: m.name,
        subtitle: `${m.unlockAndLocation} · ${m.bossAndReward}`,
        category: 'Memories',
        tab: 'walkthrough',
        stopId: m.id,
        keywords: m.floorsAndCap,
      });
    }
    for (const t of ALL_TRACKABLES) {
      if (t.category === 'walkthrough' || t.category === 'memory') continue;
      docs.push({
        id: `search-${t.id}`,
        title: t.label,
        subtitle: `Jump to ${t.tab} checklist`,
        category: t.category.toUpperCase(),
        tab: t.tab,
        stopId: t.tab === 'jobs-buddies' || t.tab === 'gear-forge' ? t.id : undefined,
        keywords: `${t.category}`,
      });
    }
    return docs;
  }, []);

  const navigateTab = useCallback(
    (tab: NavTabId, targetId?: string) => {
      setCompanion((prev) => ({
        ...prev,
        activeTab: tab,
        ...(targetId ? { activeArcFilter: 'all', showOnlyKeyUnlocks: false } : {}),
      }));
      if (targetId) {
        setFocusTarget((prev) => ({ id: targetId, seq: (prev?.seq ?? 0) + 1 }));
        if (targetId.startsWith('wt-')) setLastVisitedStop(targetId);
      } else {
        setFocusTarget(undefined);
      }
    },
    [setLastVisitedStop],
  );

  const labelForId = useCallback(
    (id: string) => {
      const rawLabel = Object.prototype.hasOwnProperty.call(TRACKABLE_LABELS, id) ? TRACKABLE_LABELS[id] : id;
      return formatSpoilerText(rawLabel, state.preferences.spoilerSafe);
    },
    [state.preferences.spoilerSafe],
  );

  const anyModalOpen = Boolean(conflict) || authOpen || paletteOpen;

  const syncButtonLabel = !user
    ? 'Cloud Sync'
    : syncStatus === 'syncing'
      ? 'Syncing…'
      : syncStatus === 'synced'
        ? 'Synced'
        : syncStatus === 'conflict'
          ? 'Sync Conflict'
          : syncStatus === 'error'
            ? 'Sync Error'
            : 'Cloud Sync';

  return (
    <div className="min-h-screen max-w-full flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded-lg px-3 py-2 text-xs font-semibold cmd-skip-link"
      >
        Skip to main content
      </a>

      <header inert={anyModalOpen} className="sticky top-0 z-40 w-full min-w-0 max-w-full cmd-topbar border-b border-[var(--border-subtle)]">
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 max-w-full">
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              className="btn-secondary min-h-9 inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-mono font-semibold shrink-0"
              title="Back to Final Fantasy 100% Guides Hub"
            >
              ← FF Hub
            </a>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-lg font-bold text-[var(--ink-primary)] truncate">
                {GUIDE_TITLE}
              </h1>
              <p className="text-[11px] text-[var(--ink-muted)] truncate hidden sm:block">{GUIDE_SUBTITLE}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden md:inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold cmd-badge-amber">
              {progress.percent}% ({progress.done}/{progress.total})
            </span>

            <button
              type="button"
              onClick={() => {
                setAuthOpen(false);
                setPaletteOpen(true);
              }}
              className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
              aria-label="Open global search (Ctrl+K)"
            >
              Search <span className="font-mono text-[10px] ml-1">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setSpoilerSafe(!state.preferences.spoilerSafe)}
              aria-pressed={state.preferences.spoilerSafe}
              className={`min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                state.preferences.spoilerSafe ? 'cmd-badge-amber' : 'btn-secondary'
              }`}
            >
              {state.preferences.spoilerSafe ? 'Spoilers: Safe' : 'Spoilers: Shown'}
            </button>

            <button
              type="button"
              onClick={() => setTheme(state.preferences.theme === 'dark' ? 'light' : 'dark')}
              className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
              aria-label="Toggle dark or light theme"
            >
              {state.preferences.theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={openAuthModal}
              className="btn-primary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              {syncButtonLabel}
            </button>
          </div>
        </div>

      </header>

      <div inert={anyModalOpen} className="w-full min-w-0 max-w-full border-b border-[var(--border-subtle)] bg-[var(--surface-canvas)]">
        <nav
          aria-label="Chocobo's Mystery Dungeon Guide Sections"
          className="mx-auto w-full min-w-0 max-w-7xl px-4 py-2 flex flex-wrap items-center gap-1.5"
        >
          {NAV_TABS.map((tab) => {
            const active = companion.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => navigateTab(tab.id)}
                className={`shrink-0 min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  active ? 'tab-pill-active' : 'btn-ghost'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <main id="main-content" tabIndex={-1} inert={anyModalOpen} className="flex-1 mx-auto w-full min-w-0 max-w-7xl px-4 py-6 outline-none">
        {companion.activeTab === 'hub' && (
          <HubView
            checked={state.checked}
            platformMode={state.preferences.platformMode}
            guideMode={state.preferences.guideMode}
            spoilerSafe={state.preferences.spoilerSafe}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetPlatformMode={setPlatformMode}
            onSetGuideMode={setGuideMode}
            onNavigateTab={navigateTab}
          />
        )}
        {companion.activeTab === 'walkthrough' && (
          <WalkthroughView
            checked={state.checked}
            guideMode={state.preferences.guideMode}
            spoilerSafe={state.preferences.spoilerSafe}
            arcFilter={companion.activeArcFilter}
            showOnlyKeyUnlocks={companion.showOnlyKeyUnlocks}
            focusTarget={focusTarget}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetArcFilter={(f) => {
              setFocusTarget(undefined);
              setCompanion((p) => ({ ...p, activeArcFilter: f }));
            }}
            onSetShowOnlyKeyUnlocks={(v) => {
              setFocusTarget(undefined);
              setCompanion((p) => ({ ...p, showOnlyKeyUnlocks: v }));
            }}
            onToggleItem={toggleItem}
            onVisitStop={setLastVisitedStop}
          />
        )}
        {companion.activeTab === 'jobs-buddies' && (
          <JobsBuddiesView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            focusTarget={focusTarget}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'gear-forge' && (
          <GearForgeView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            focusTarget={focusTarget}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'superbosses' && <SuperbossesView spoilerSafe={state.preferences.spoilerSafe} />}
        {companion.activeTab === 'trophies' && (
          <TrophiesView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'notes' && (
          <NotesView
            state={state}
            ownerUid={user?.uid}
            onSetNotes={setNotes}
            onImportState={replaceState}
            onResetProgress={resetProgress}
            onOpenAuth={openAuthModal}
          />
        )}
      </main>

      <footer inert={anyModalOpen} className="w-full min-w-0 max-w-full border-t border-[var(--border-subtle)] px-4 py-5 text-center text-xs text-[var(--ink-muted)]">
        <p>
          Chocobo’s Mystery Dungeon Every Buddy! — 100% Memory Codex · Part of the{' '}
          <a href="https://appl3tree.github.io/FF-Guides/" className="underline hover:text-[var(--accent-amber)]">
            Final Fantasy 100% Guides Suite
          </a>
        </p>
      </footer>

      <AuthSyncModal
        open={authOpen && !conflict}
        onClose={() => setAuthOpen(false)}
        user={user}
        syncStatus={syncStatus}
        syncError={syncError}
        isFirebaseConfigured={isFirebaseConfigured}
        onForceSync={forcePushCloud}
      />

      <SyncConflictModal conflict={conflict} labelForId={labelForId} onResolve={resolveConflict} />

      <CommandPalette
        open={paletteOpen && !conflict}
        onClose={() => setPaletteOpen(false)}
        docs={searchDocs}
        spoilerSafe={state.preferences.spoilerSafe}
        onNavigate={navigateTab}
      />
    </div>
  );
}
