/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Instagram,
  Monitor,
  Palette,
  Wrench,
} from 'lucide-react';
import {
  DREAM_GARAGE,
  GAME_VAULT,
  OPERATING_SYSTEMS,
  PC_SPECS,
  PROFILE,
  SKILLS,
  type CarCategory,
  type GameCategory,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { CarVisual } from './components/CarVisual';
import { GamePosterVisual } from './components/GamePosterVisual';
import { DetailModal, type ModalTarget } from './components/DetailModal';
import { ScrollReveal } from './components/ScrollReveal';

const CAR_CATEGORIES: CarCategory[] = ['All', 'Hypercar', 'Muscle', 'Sports'];
const GAME_CATEGORIES: GameCategory[] = ['All', 'Horror', 'Open World & Action', 'Racing'];

const SKILL_ICON_MAP = {
  'pc-building': Cpu,
  'graphics-editing': Palette,
  'diy-tech': Wrench,
} as const;

export default function App() {
  const [carFilter, setCarFilter] = useState<CarCategory>('All');
  const [gameFilter, setGameFilter] = useState<GameCategory>('All');
  const [activeSkillId, setActiveSkillId] = useState<string>(SKILLS[0].id);
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [copiedHandle, setCopiedHandle] = useState(false);

  const [heroImgError, setHeroImgError] = useState(false);
  const [muscleImgError, setMuscleImgError] = useState(false);
  const [rigImgError, setRigImgError] = useState(false);

  const filteredCars = useMemo(
    () =>
      carFilter === 'All'
        ? DREAM_GARAGE
        : DREAM_GARAGE.filter((car) => car.category === carFilter),
    [carFilter]
  );

  const filteredGames = useMemo(
    () =>
      gameFilter === 'All'
        ? GAME_VAULT
        : GAME_VAULT.filter((game) => game.category === gameFilter),
    [gameFilter]
  );

  const activeSkill = useMemo(
    () => SKILLS.find((s) => s.id === activeSkillId) ?? SKILLS[0],
    [activeSkillId]
  );

  const handleCopyInstagram = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.instagramHandle);
      } else {
        const temp = document.createElement('textarea');
        temp.value = PROFILE.instagramHandle;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      setCopiedHandle(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#0a0a0c] text-[#f4f4f6] overflow-x-hidden">
      <Navbar />

      <main>
        {/* 1. HERO SECTION — Split-screen layout with matching visual height */}
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          {/* Subtle atmospheric background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-[#e10600]/[0.08] blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-0 h-[360px] w-[360px] rounded-full bg-[#00e5ff]/[0.06] blur-[110px]"
          />

          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left typography column */}
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-zinc-400">
                  {PROFILE.roles.join(' · ')}
                </p>

                <div className="space-y-3">
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-bold leading-[0.98] tracking-[0.015em] text-white">
                    {PROFILE.displayTitle}
                  </h1>
                  <p className="font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#00e5ff]">
                    {PROFILE.subtitle}
                  </p>
                </div>

                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-300">
                  Building custom rigs, exploring dark survival horror and open-world legends,
                  crafting sharp automotive edits, and collecting dream supercar specs.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#garage"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#e10600] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all hover:bg-[#c50500] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
                  >
                    Explore My Garage
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#games"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm font-semibold text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-[#00e5ff]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
                  >
                    View Game Vault
                  </a>
                </div>
              </div>

              {/* Right visual showcase container */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden rounded-2xl border border-white/10 bg-[#111116]">
                  {!heroImgError ? (
                    <img
                      src={PROFILE.heroImage}
                      alt="Crimson red mid-engine hypercar in a dark obsidian garage with red and cyan strip lights"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center blueprint-grid text-zinc-400 text-sm">
                      Garage Showcase Visual
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/85 via-[#0a0a0c]/15 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-zinc-300">Featured Vision</p>
                      <p className="font-display text-xl font-semibold text-white tracking-wide">
                        Performance &amp; Dark Studio Design
                      </p>
                    </div>
                    <span className="text-xs font-mono text-[#00e5ff] whitespace-nowrap shrink-0">
                      {PROFILE.instagramHandle}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width summary strip below the hero split */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/[0.08] pt-8">
              <div>
                <p className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {String(DREAM_GARAGE.length).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">Dream Garage Icons</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {String(GAME_VAULT.length).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">Curated Game Titles</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {String(OPERATING_SYSTEMS.length).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">Configured OS Setups</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-bold text-white">Dual</p>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">Monitor Editing Rig</p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle kinetic editorial divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-white/[0.06] bg-[#0e0e13] py-3.5"
        >
          <div className="marquee-track text-xs font-mono tracking-[0.14em] text-zinc-500 uppercase">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Supercars &amp; Hypercars</span>
                <span className="text-[#e10600]">·</span>
                <span>Resident Evil Franchise</span>
                <span className="text-[#00e5ff]">·</span>
                <span>Open-World Modding</span>
                <span className="text-[#e10600]">·</span>
                <span>PC Building &amp; Multi-Boot OS</span>
                <span className="text-[#00e5ff]">·</span>
                <span>YouTube Thumbnails &amp; Reels</span>
                <span className="text-[#e10600]">·</span>
                <span>DIY Electronics Tinkering</span>
                <span className="text-[#00e5ff]">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. ABOUT & SKILLS SECTION */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div className="space-y-2">
                <p className="text-xs font-mono text-[#00e5ff] tracking-wide">01. Profile</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  About &amp; Core Skills
                </h2>
              </div>
              <p className="max-w-md text-sm text-zinc-400">
                Combining classroom curiosity with hands-on PC building, gaming worlds, and
                automotive visual design.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Bio card */}
              <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="text-white font-medium">{PROFILE.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>Class 9 Student</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[#00e5ff]">{PROFILE.instagramHandle}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    Obsessed with how fast machines, games, and custom PCs work.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                    {PROFILE.bio}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.08] pt-5 text-xs text-zinc-400">
                  <div>
                    <p className="text-zinc-500">Focus Areas</p>
                    <p className="mt-1 font-medium text-zinc-200">Hardware &amp; Modding</p>
                  </div>
                  <div>
                    <p className="text-zinc-500">Creative Output</p>
                    <p className="mt-1 font-medium text-zinc-200">Thumbnails &amp; Reels</p>
                  </div>
                  <div>
                    <p className="text-zinc-500">Favorite Genres</p>
                    <p className="mt-1 font-medium text-zinc-200">Horror · Open World · Sim</p>
                  </div>
                </div>
              </div>

              {/* Atmospheric automotive visual showcase */}
              <div className="lg:col-span-5 relative min-h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#111116]">
                {!muscleImgError ? (
                  <img
                    src={PROFILE.muscleShowcaseImage}
                    alt="Gloss black American V8 muscle coupe in dark moody studio mist with warm red headlights"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setMuscleImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center blueprint-grid text-zinc-400 text-sm">
                    Automotive Render Study
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/88 via-[#0a0a0c]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 space-y-1">
                  <p className="text-xs font-mono text-[#ff5954]">Visual Direction</p>
                  <p className="font-display text-xl font-semibold text-white">
                    Dark Automotive Mood &amp; Edits
                  </p>
                  <p className="text-xs text-zinc-300">
                    High-contrast renders, Canva compositions, and bold typography.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive Skill Selector Cards */}
          <ScrollReveal delayMs={140}>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {SKILLS.map((skill) => {
                const Icon = SKILL_ICON_MAP[skill.id as keyof typeof SKILL_ICON_MAP] ?? Cpu;
                const isActive = skill.id === activeSkill.id;
                const borderClass =
                  skill.accent === 'crimson'
                    ? isActive
                      ? 'border-[#e10600]/70 bg-[#171113]'
                      : 'border-white/[0.08] bg-[#111116] hover-glow-crimson'
                    : isActive
                      ? 'border-[#00e5ff]/65 bg-[#10161a]'
                      : 'border-white/[0.08] bg-[#111116] hover-glow-cyan';

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setActiveSkillId(skill.id)}
                    aria-pressed={isActive}
                    className={`group text-left rounded-2xl border p-6 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${borderClass}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        {skill.index}
                      </span>
                      <Icon
                        className={`h-5 w-5 transition-colors ${
                          skill.accent === 'crimson' ? 'text-[#e10600]' : 'text-[#00e5ff]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {skill.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{skill.summary}</p>
                    <p
                      className={`mt-4 text-xs font-medium ${
                        isActive
                          ? skill.accent === 'crimson'
                            ? 'text-[#ff6964]'
                            : 'text-[#00e5ff]'
                          : 'text-zinc-500 group-hover:text-zinc-300'
                      }`}
                    >
                      {isActive ? 'Viewing breakdown' : 'Select to inspect'}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Skill Breakdown Panel */}
            <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#111116]/80 p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="space-y-2 lg:max-w-sm">
                  <p className="text-xs font-mono text-zinc-400">
                    Skill {activeSkill.index} · Breakdown
                  </p>
                  <h4 className="font-display text-2xl font-bold text-white">
                    {activeSkill.title}
                  </h4>
                  <p className="text-sm text-zinc-400">{activeSkill.focusNote}</p>
                  <p className="pt-2 text-xs text-zinc-400">
                    {activeSkill.tools.join(' · ')}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 lg:flex-1 lg:max-w-xl">
                  {activeSkill.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          activeSkill.accent === 'crimson' ? 'bg-[#e10600]' : 'bg-[#00e5ff]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. MY DREAM GARAGE (SUPERCAR SHOWCASE) */}
        <section
          id="garage"
          className="border-t border-white/[0.06] bg-[#0d0d11]/60 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-[#e10600] tracking-wide">
                    02. Automotive Collection
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                    My Dream Garage
                  </h2>
                  <p className="max-w-xl text-sm text-zinc-400">
                    A curated lineup of Italian hypercars, American muscle icons, and precision
                    German machines. Select any card to view full specs.
                  </p>
                </div>

                {/* Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter dream garage by category"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-[#14141a] p-1 border border-white/[0.07] self-start lg:self-auto"
                >
                  {CAR_CATEGORIES.map((category) => {
                    const count =
                      category === 'All'
                        ? DREAM_GARAGE.length
                        : DREAM_GARAGE.filter((c) => c.category === category).length;
                    const active = carFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCarFilter(category)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                          active
                            ? 'bg-[#e10600] text-white'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span>{category}</span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            active ? 'text-white/85' : 'text-zinc-500'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCars.map((car) => (
                <button
                  key={car.id}
                  type="button"
                  onClick={() => setModalTarget({ type: 'car', item: car })}
                  className={`group card-enter text-left flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121217] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                    car.accent === 'crimson' ? 'hover-glow-crimson' : 'hover-glow-cyan'
                  }`}
                >
                  <CarVisual car={car} className="aspect-[4/3] w-full shrink-0" />
                  <div className="flex flex-1 flex-col justify-between p-5 gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span>{car.make}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            car.accent === 'crimson' ? 'text-[#ff6964]' : 'text-[#00e5ff]'
                          }
                        >
                          {car.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{car.origin.split(',')[1]?.trim() || car.origin}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                        {car.name}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 line-clamp-2">
                        {car.highlight}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.07] pt-3 text-xs font-mono text-zinc-300 tabular-nums">
                      <span>{car.power}</span>
                      <span>{car.topSpeed}</span>
                      <span className="text-zinc-500">{car.zeroToHundred}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4. THE GAME VAULT */}
        <section
          id="games"
          className="border-t border-white/[0.06] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-[#00e5ff] tracking-wide">
                    03. Favorites Archive
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                    The Game Vault
                  </h2>
                  <p className="max-w-xl text-sm text-zinc-400">
                    From the entire Resident Evil horror franchise to story-rich open worlds and
                    modded free-roam racing builds.
                  </p>
                </div>

                {/* Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter games by genre"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-[#14141a] p-1 border border-white/[0.07] self-start lg:self-auto"
                >
                  {GAME_CATEGORIES.map((category) => {
                    const count =
                      category === 'All'
                        ? GAME_VAULT.length
                        : GAME_VAULT.filter((g) => g.category === category).length;
                    const active = gameFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setGameFilter(category)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                          active
                            ? 'bg-[#00e5ff] text-[#0a0a0c]'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span>{category}</span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            active ? 'text-[#0a0a0c]/75' : 'text-zinc-500'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGames.map((game) => (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => setModalTarget({ type: 'game', item: game })}
                  className={`group card-enter text-left flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121217] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                    game.accent === 'crimson' ? 'hover-glow-crimson' : 'hover-glow-cyan'
                  }`}
                >
                  <GamePosterVisual game={game} className="h-28 w-full shrink-0" />
                  <div className="flex flex-1 flex-col justify-between p-5 gap-3">
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        {game.title}
                      </h3>
                      <p className="text-xs text-zinc-400">{game.tagLine}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-xs text-zinc-400">
                      <span className="truncate">{game.developer}</span>
                      <span className="whitespace-nowrap shrink-0 font-mono text-[11px] text-zinc-300">
                        {game.modStatus}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WORKSTATION / PC SPECS SECTION */}
        <section
          id="workstation"
          className="border-t border-white/[0.06] bg-[#0d0d11]/60 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-[#e10600] tracking-wide">
                    04. Hardware Setup
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                    My Workstation
                  </h2>
                </div>
                <p className="max-w-md text-sm text-zinc-400">
                  Custom gaming and editing rig tuned for multi-OS experimentation, modded open
                  worlds, and dual-monitor workflow.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80}>
              {/* Restrained neon-accented frame around single-elevation hardware card */}
              <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#e10600]/45 via-white/10 to-[#00e5ff]/45">
                <div className="overflow-hidden rounded-[15px] bg-[#101015] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Rig photo */}
                  <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[420px] bg-[#0c0c10]">
                    {!rigImgError ? (
                      <img
                        src={PROFILE.workstationImage}
                        alt="Dual-monitor dark custom gaming PC workstation with subtle red and cyan internal lighting"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() => setRigImgError(true)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 blueprint-grid text-zinc-400 text-sm">
                        <Monitor className="h-8 w-8 text-zinc-500" aria-hidden="true" />
                        <span>Dual-Monitor Alienware Setup</span>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101015]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 space-y-1">
                      <p className="text-xs font-mono text-[#00e5ff]">Main Gaming Rig</p>
                      <p className="font-display text-2xl font-bold text-white">
                        Alienware Aurora R4 Build
                      </p>
                    </div>
                  </div>

                  {/* Specs breakdown */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="divide-y divide-white/[0.08]">
                      {PC_SPECS.map((spec) => (
                        <div
                          key={spec.label}
                          className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                        >
                          <span className="text-xs font-medium text-zinc-500 shrink-0 sm:w-36">
                            {spec.label}
                          </span>
                          <div className="sm:text-right">
                            <p className="font-mono text-sm font-semibold text-white">
                              {spec.value}
                            </p>
                            <p className="text-xs text-zinc-400">{spec.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-white/[0.08] pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <span className="text-xs text-zinc-500">Multi-Boot Environments</span>
                      <p className="text-xs font-mono text-zinc-300">
                        {OPERATING_SYSTEMS.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* 6. FOOTER / CONNECT SECTION */}
      <footer id="connect" className="border-t border-white/[0.08] bg-[#08080a]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10 border-b border-white/[0.08]">
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#00e5ff]">Connect</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Follow the builds &amp; edits
              </h2>
              <p className="text-sm text-zinc-400">
                Automotive reels, gaming thumbnails, and PC hardware upgrades on Instagram.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-md bg-[#e10600] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#c50500] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                {PROFILE.instagramHandle}
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyInstagram}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#00e5ff]/60 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
              >
                {copiedHandle ? (
                  <>
                    <Check className="h-4 w-4 text-[#00e5ff]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Handle
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-zinc-500">
            <p>© 2026 Built by {PROFILE.name}.</p>

            <div className="flex items-center gap-6">
              <a href="#about" className="hover:text-zinc-200 transition-colors">
                About
              </a>
              <a href="#garage" className="hover:text-zinc-200 transition-colors">
                Garage
              </a>
              <a href="#games" className="hover:text-zinc-200 transition-colors">
                Game Vault
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 font-medium text-zinc-300 hover:text-[#00e5ff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] rounded-sm"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <DetailModal target={modalTarget} onClose={() => setModalTarget(null)} />
    </div>
  );
}
