import { useEffect, useMemo, useState } from 'react';
import type {
  BrandEntry,
  CollarCatalogEntry,
  GearEntry,
  SaddleCatalogEntry,
  TalonCatalogEntry,
} from '../../types/guide';
import { ForgeAnd500FSchematic } from '../svg/ForgeAnd500FSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface GearForgeViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  focusTarget?: { id: string; seq: number };
  onToggleItem: (id: string) => void;
}

type GearSubTab = 'overview' | 'talons-saddles' | 'collars-brands';
type SlotFilter = 'all' | 'talons' | 'saddles';

interface GearBundle {
  gear: GearEntry[];
  rules: { title: string; detail: string }[];
  talons: TalonCatalogEntry[];
  saddles: SaddleCatalogEntry[];
  collars: CollarCatalogEntry[];
  talonBrands: BrandEntry[];
  saddleBrands: BrandEntry[];
  trophyNotes: string[];
}

let cachedGearBundle: GearBundle | null = null;

export function GearForgeView({
  checked,
  spoilerSafe,
  focusTarget,
  onToggleItem,
}: GearForgeViewProps) {
  const [data, setData] = useState<GearBundle | null>(cachedGearBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [subTab, setSubTab] = useState<GearSubTab>('overview');
  const [slotFilter, setSlotFilter] = useState<SlotFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (cachedGearBundle) {
      setData(cachedGearBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/equipmentDungeonsData')
      .then((mod) => {
        cachedGearBundle = {
          gear: mod.ENDGAME_GEAR_DATA,
          rules: mod.FORGE_AND_BRAND_RULES,
          talons: mod.TALONS_CATALOG_DATA,
          saddles: mod.SADDLES_CATALOG_DATA,
          collars: mod.COLLARS_CATALOG_DATA,
          talonBrands: mod.TALON_BRANDS_DATA,
          saddleBrands: mod.SADDLE_BRANDS_DATA,
          trophyNotes: mod.GEAR_TROPHY_NOTES,
        };
        if (!alive) return;
        setData(cachedGearBundle);
      })
      .catch(() => {
        if (!alive) return;
        setLoadErr(true);
      });
    return () => {
      alive = false;
    };
  }, [attempt]);

  useEffect(() => {
    if (!focusTarget || !data) return;
    const id = focusTarget.id;
    if (id === 'talons-saddles' || id.startsWith('tal-') || id.startsWith('sad-')) {
      setSubTab('talons-saddles');
      setSlotFilter(id.startsWith('tal-') ? 'talons' : id.startsWith('sad-') ? 'saddles' : 'all');
      setQuery('');
    } else if (
      id === 'collars-brands' ||
      id.startsWith('col-') ||
      id.startsWith('tbr-') ||
      id.startsWith('sbr-')
    ) {
      setSubTab('collars-brands');
      setQuery('');
    } else {
      setSubTab('overview');
      setQuery('');
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusTarget, data]);

  const q = query.trim().toLowerCase();

  const filteredTalons = useMemo(() => {
    if (!data || slotFilter === 'saddles') return [];
    if (!q) return data.talons;
    return data.talons.filter((t) =>
      formatSpoilerText(`${t.name} ${t.innateBrand} ${t.sources}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, slotFilter, spoilerSafe]);

  const filteredSaddles = useMemo(() => {
    if (!data || slotFilter === 'talons') return [];
    if (!q) return data.saddles;
    return data.saddles.filter((s) =>
      formatSpoilerText(`${s.name} ${s.innateBrand} ${s.sources}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, slotFilter, spoilerSafe]);

  const filteredCollars = useMemo(() => {
    if (!data) return [];
    if (!q) return data.collars;
    return data.collars.filter((c) =>
      formatSpoilerText(`${c.name} ${c.effect} ${c.sources} ${c.warningNote ?? ''}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, spoilerSafe]);

  const filteredTalonBrands = useMemo(() => {
    if (!data) return [];
    if (!q) return data.talonBrands;
    return data.talonBrands.filter((b) =>
      formatSpoilerText(`${b.name} ${b.category} ${b.effect} ${b.sourceGear}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, spoilerSafe]);

  const filteredSaddleBrands = useMemo(() => {
    if (!data) return [];
    if (!q) return data.saddleBrands;
    return data.saddleBrands.filter((b) =>
      formatSpoilerText(`${b.name} ${b.category} ${b.effect} ${b.sourceGear}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, spoilerSafe]);

  if (loadErr) {
    return (
      <div role="alert" className="rounded-2xl cmd-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-coral)] font-semibold">Could not load the Gear &amp; Forge guide.</p>
        <button
          type="button"
          onClick={() => setAttempt((n) => n + 1)}
          className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold"
        >
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl cmd-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading Freja’s Forge (+99 Cap), 59 Talons, 53 Saddles, 28 Collars &amp; Brand Tables…
      </div>
    );
  }

  const doneCount = data.gear.filter((g) => checked[g.id]).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Freja’s Forge, 140 Equipment Items &amp; Complete Brand Tables
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Switch &amp; PS4 Every Buddy! complete database (Wii-only items excluded): 59 Talons, 53 Saddles, 28 Collars, and all 61 Brands.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Gear and Forge sections">
            {(
              [
                ['overview', `Forge & Key Gear (${doneCount}/${data.gear.length})`],
                ['talons-saddles', `59 Talons & 53 Saddles (${data.talons.length + data.saddles.length})`],
                ['collars-brands', `28 Collars & All Brands (${data.collars.length + data.talonBrands.length + data.saddleBrands.length})`],
              ] as [GearSubTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={subTab === id}
                onClick={() => {
                  setSubTab(id);
                  setQuery('');
                }}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  subTab === id ? 'tab-pill-active' : 'btn-secondary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {(subTab === 'talons-saddles' || subTab === 'collars-brands') && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                subTab === 'talons-saddles'
                  ? 'Filter 59 Talons & 53 Saddles by name, Brand, or dungeon (e.g. Trident, No-Stun, Irma)…'
                  : 'Filter 28 Collars & 61 Brands by name, effect, or source item (e.g. Ribbon, ALL, Mirage)…'
              }
              aria-label={
                subTab === 'talons-saddles'
                  ? 'Filter Talons and Saddles catalog'
                  : 'Filter Collars and Brands catalog'
              }
              className="flex-1 rounded-lg px-3 py-2 text-xs cmd-input"
            />
            {subTab === 'talons-saddles' && (
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter equipment slot">
                {(
                  [
                    ['all', `All (${data.talons.length + data.saddles.length})`],
                    ['talons', `Talons (${data.talons.length})`],
                    ['saddles', `Saddles (${data.saddles.length})`],
                  ] as [SlotFilter, string][]
                ).map(([slot, label]) => (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={slotFilter === slot}
                    onClick={() => setSlotFilter(slot)}
                    className={`min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                      slotFilter === slot ? 'tab-pill-active' : 'btn-secondary'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {subTab === 'overview' && (
        <>
          <ForgeAnd500FSchematic spoilerSafe={spoilerSafe} />

          <section className="rounded-2xl cmd-card p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Freja’s Forge Rules &amp; Proven 7-Slot 500F Brand Builds
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {data.rules.map((r) => (
                <div key={r.title} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
                  <p className="font-semibold text-sm text-[var(--accent-meadow)]">{r.title}</p>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">
                    <SpoilerText text={r.detail} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl cmd-callout-amber p-4 space-y-2 text-xs">
            <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Collector Trophy, Appraisal &amp; Switch/PS4 Edition Notes
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)]">
              {data.trophyNotes.map((note, idx) => (
                <li key={idx}>
                  <SpoilerText text={note} spoilerSafe={spoilerSafe} />
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl cmd-card p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Key Endgame Talons, Saddles &amp; Collars ({doneCount} / {data.gear.length} milestones)
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                Note: Ragnarok, Excalibur, and Ultima Weapon are NOT Talons in Every Buddy! (they are Knight abilities).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {data.gear.map((g) => {
                const done = Boolean(checked[g.id]);
                return (
                  <div
                    key={g.id}
                    id={g.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3"
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done}
                      aria-label={`Mark ${formatSpoilerText(g.name, spoilerSafe)} obtained`}
                      onClick={() => onToggleItem(g.id)}
                      className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                        done
                          ? 'cmd-badge-meadow'
                          : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {done ? '✓' : '★'}
                    </button>
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-sm text-[var(--ink-primary)]">
                          <SpoilerText text={g.name} spoilerSafe={spoilerSafe} />
                        </p>
                        <span className="rounded px-2 py-0.5 text-[10px] font-mono font-semibold cmd-badge-amber">
                          {g.slot}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-[var(--accent-sky)]">{g.baseAndMaxHone}</p>
                      <p className="text-[var(--ink-secondary)]">{g.innateAndSlots}</p>
                      <p className="text-[11px] text-[var(--ink-muted)]">
                        <SpoilerText text={g.whereToFind} spoilerSafe={spoilerSafe} />
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {subTab === 'talons-saddles' && (
        <div id="talons-saddles" className="scroll-mt-40 sm:scroll-mt-28 space-y-6">
          {filteredTalons.length === 0 && filteredSaddles.length === 0 ? (
            <div className="rounded-2xl cmd-card p-6 text-xs text-[var(--ink-muted)]">
              No Talons or Saddles matched that search. Clear the filter box or switch slots to view all 59 Talons and 53 Saddles.
            </div>
          ) : (
            <>
              {filteredTalons.length > 0 && (
                <section className="rounded-2xl cmd-card p-5 space-y-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      All 59 Obtainable Talons ({filteredTalons.length} shown)
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      Appraise every Talon to count for <strong>Talon-ted Explorer</strong>. Shops and Goblin’s Fortune always grant maximum Brand slots.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                    {filteredTalons.map((t) => (
                      <article
                        key={t.id}
                        id={t.id}
                        className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                            <span className="font-mono text-[11px] text-[var(--ink-muted)] mr-1.5">
                              #{t.number}
                            </span>
                            <SpoilerText text={t.name} spoilerSafe={spoilerSafe} />
                          </h4>
                          <span
                            className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              t.overhoneCap === 99 ? 'cmd-badge-meadow' : 'cmd-badge-amber'
                            }`}
                          >
                            {t.honeCap === 0
                              ? `ATK ${t.baseAtk} · No Hone`
                              : `ATK ${t.baseAtk} · +${t.honeCap} (+${t.overhoneCap})`}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-[var(--accent-sky)]">
                          Max {t.maxSlots} Slots · Brand: {t.innateBrand}
                          {t.innateRustproof ? ' · Built-in Rustproof' : ''}
                        </p>
                        <p className="text-[11px] text-[var(--ink-secondary)]">
                          <strong className="text-[var(--ink-primary)]">Sources:</strong>{' '}
                          <SpoilerText text={t.sources} spoilerSafe={spoilerSafe} />
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {filteredSaddles.length > 0 && (
                <section className="rounded-2xl cmd-card p-5 space-y-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      All 53 Obtainable Saddles ({filteredSaddles.length} shown)
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      Appraise every Saddle to count for <strong>Saddle Up!</strong>. Only one endgame Saddle reaches +99 overhone.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                    {filteredSaddles.map((s) => (
                      <article
                        key={s.id}
                        id={s.id}
                        className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                            <span className="font-mono text-[11px] text-[var(--ink-muted)] mr-1.5">
                              #{s.number}
                            </span>
                            <SpoilerText text={s.name} spoilerSafe={spoilerSafe} />
                          </h4>
                          <span
                            className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              s.overhoneCap === 99 ? 'cmd-badge-meadow' : 'cmd-badge-amber'
                            }`}
                          >
                            {s.honeCap === 0
                              ? `DEF ${s.baseDef} · No Hone`
                              : `DEF ${s.baseDef} · +${s.honeCap} (+${s.overhoneCap})`}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-[var(--accent-sky)]">
                          Max {s.maxSlots} Slots · Brand: {s.innateBrand}
                          {s.innateRustproof ? ' · Built-in Rustproof' : ''}
                        </p>
                        <p className="text-[11px] text-[var(--ink-secondary)]">
                          <strong className="text-[var(--ink-primary)]">Sources:</strong>{' '}
                          <SpoilerText text={s.sources} spoilerSafe={spoilerSafe} />
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      )}

      {subTab === 'collars-brands' && (
        <div id="collars-brands" className="scroll-mt-40 sm:scroll-mt-28 space-y-6">
          <section className="rounded-2xl cmd-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 28 Collars — Collar Collector ({filteredCollars.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                Store 1 copy of each Collar in Blaroo Storage to auto-identify future pickups in regular dungeons. Reminder: <strong>Blessed Rosary</strong> is an Other Item (Harry’s Shop), not a Collar.
              </p>
            </div>
            {filteredCollars.length === 0 ? (
              <p className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No Collars matched that search.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {filteredCollars.map((c) => (
                  <article
                    key={c.id}
                    id={c.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1"
                  >
                    <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                      <span className="font-mono text-[11px] text-[var(--ink-muted)] mr-1.5">
                        #{c.number}
                      </span>
                      {c.name}
                    </h4>
                    <p className="text-[var(--ink-secondary)]">
                      <SpoilerText text={c.effect} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)]">
                      <strong className="text-[var(--ink-secondary)]">Sources:</strong>{' '}
                      <SpoilerText text={c.sources} spoilerSafe={spoilerSafe} />
                    </p>
                    {c.warningNote && (
                      <p className="rounded-lg cmd-callout-coral px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                        <strong className="text-[var(--accent-coral)]">Important:</strong>{' '}
                        <SpoilerText text={c.warningNote} spoilerSafe={spoilerSafe} />
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl cmd-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Complete Talon Brands ({filteredTalonBrands.length} / {data.talonBrands.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                32 fusable Brands + non-fusable Absolute. There is <strong>NO Drain Brand</strong> for Talons in Every Buddy!.
              </p>
            </div>
            {filteredTalonBrands.length === 0 ? (
              <p className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No Talon Brands matched that search.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                {filteredTalonBrands.map((b) => (
                  <article
                    key={b.id}
                    id={b.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h4 className="font-semibold text-[var(--ink-primary)]">{b.name}</h4>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          b.fusable ? 'cmd-badge-sky' : 'cmd-badge-coral'
                        }`}
                      >
                        {b.fusable ? b.category : 'Non-Fusable'}
                      </span>
                    </div>
                    <p className="text-[var(--ink-secondary)]">
                      <SpoilerText text={b.effect} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                      Source: <SpoilerText text={b.sourceGear} spoilerSafe={spoilerSafe} />
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl cmd-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Complete Saddle Brands ({filteredSaddleBrands.length} / {data.saddleBrands.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                27 fusable Brands + non-fusable Absolute. Fuse <strong>ALL</strong> + <strong>No-Stun</strong> onto your endgame Saddle!
              </p>
            </div>
            {filteredSaddleBrands.length === 0 ? (
              <p className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No Saddle Brands matched that search.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                {filteredSaddleBrands.map((b) => (
                  <article
                    key={b.id}
                    id={b.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h4 className="font-semibold text-[var(--ink-primary)]">{b.name}</h4>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          b.fusable ? 'cmd-badge-meadow' : 'cmd-badge-coral'
                        }`}
                      >
                        {b.fusable ? b.category : 'Non-Fusable'}
                      </span>
                    </div>
                    <p className="text-[var(--ink-secondary)]">
                      <SpoilerText text={b.effect} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                      Source: <SpoilerText text={b.sourceGear} spoilerSafe={spoilerSafe} />
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
