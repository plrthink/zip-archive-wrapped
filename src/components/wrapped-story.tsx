"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  communityPatches,
  formatCompact,
  formatCount,
  issueReporters,
  lastWeekVersions,
  monthlyDownloads,
  releases,
  snapshot,
  topLastWeekPackages,
} from "@/lib/year-2026";

const SLIDE_COUNT = 12;

export function WrappedStory() {
  const [index, setIndex] = useState(0);
  const [shareState, setShareState] = useState<"idle" | "copied" | "shared">(
    "idle",
  );
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex(Math.min(SLIDE_COUNT - 1, Math.max(0, next)));
  }, []);

  const goNext = useCallback(() => {
    setIndex((current) => Math.min(SLIDE_COUNT - 1, current + 1));
  }, []);

  const goPrev = useCallback(() => {
    setIndex((current) => Math.max(0, current - 1));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(SLIDE_COUNT - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, goTo]);

  const share = useCallback(async () => {
    const text = `react-native-zip-archive 2026: ${formatCount(snapshot.downloads2026)} npm downloads, ${snapshot.githubReleases} releases, latest ${snapshot.latest}.`;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "react-native-zip-archive 2026 Wrapped",
          text,
          url,
        });
        setShareState("shared");
      } catch {
        // The share sheet was closed without sharing.
      }
      return;
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    setShareState("copied");
  }, []);

  const maxMonth = useMemo(
    () => Math.max(...monthlyDownloads.map((month) => month.downloads)),
    [],
  );

  return (
    <div
      className="wrapped-grain relative flex h-dvh flex-col overflow-hidden text-[#f6efe4]"
      onTouchStart={(event) => {
        touchStart.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const end = event.changedTouches[0]?.clientX;
        touchStart.current = null;
        if (start == null || end == null) return;
        const delta = end - start;
        if (delta <= -48) goNext();
        if (delta >= 48) goPrev();
      }}
    >
      <header className="relative z-20 flex shrink-0 items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#e2a33a] uppercase">
          RNZA · 2026
        </p>
        <p className="font-mono text-[11px] text-[#cbbba6]" aria-live="polite">
          {index + 1} / {SLIDE_COUNT}
        </p>
      </header>

      <div
        className="relative z-20 flex gap-1 px-4 sm:px-8"
        role="tablist"
        aria-label="Wrapped slides"
      >
        {Array.from({ length: SLIDE_COUNT }, (_, slide) => (
          <button
            key={slide}
            type="button"
            role="tab"
            aria-selected={slide === index}
            aria-label={`Go to slide ${slide + 1}`}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"
            onClick={() => goTo(slide)}
          >
            <span
              className={`block h-full rounded-full ${
                slide <= index ? "bg-[#e2a33a]" : "bg-transparent"
              }`}
            />
          </button>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        className="absolute inset-y-0 left-0 z-10 w-[22%] cursor-w-resize bg-transparent"
        onClick={goPrev}
      />
      <button
        type="button"
        aria-label="Next slide"
        className="absolute inset-y-0 right-0 z-10 w-[28%] cursor-e-resize bg-transparent"
        onClick={goNext}
      />

      <main className="relative z-20 mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col overflow-y-auto px-5 pt-6 pb-4 sm:px-8">
        <div key={index} className="slide-enter flex min-h-full flex-1 flex-col">
          {index === 0 && <CoverSlide onOpen={goNext} />}
          {index === 1 && <DownloadsSlide />}
          {index === 2 && <GrowthSlide />}
          {index === 3 && <MonthSlide maxMonth={maxMonth} />}
          {index === 4 && <PeakSlide />}
          {index === 5 && <VersionSlide />}
          {index === 6 && <ReleaseSlide />}
          {index === 7 && <SecuritySlide />}
          {index === 8 && <ApiSlide />}
          {index === 9 && <PeopleSlide />}
          {index === 10 && <CadenceSlide />}
          {index === 11 && (
            <SummarySlide
              shareState={shareState}
              onShare={share}
              onReplay={() => {
                setShareState("idle");
                goTo(0);
              }}
            />
          )}
        </div>
      </main>

      <footer className="relative z-20 flex shrink-0 items-center justify-between gap-3 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
        <Button
          variant="outline"
          className="h-10 border-white/20 bg-transparent px-4 text-[#f6efe4] hover:bg-white/10"
          onClick={goPrev}
          disabled={index === 0}
        >
          Back
        </Button>
        <p className="hidden text-center font-mono text-[11px] text-[#cbbba6] sm:block">
          Tap, swipe, or use arrow keys
        </p>
        <Button
          className="h-10 bg-[#e2a33a] px-4 text-[#1a120c] hover:bg-[#f0b654]"
          onClick={index === SLIDE_COUNT - 1 ? () => goTo(0) : goNext}
        >
          {index === 0 ? "Unzip" : index === SLIDE_COUNT - 1 ? "Replay" : "Next"}
        </Button>
      </footer>
    </div>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.24em] text-[#e2a33a] uppercase">
      {children}
    </p>
  );
}

function CoverSlide({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="flex flex-1 flex-col justify-between">
      <div>
        <Kicker>Year in review</Kicker>
        <h1 className="mt-4 max-w-xl font-heading text-5xl leading-[0.95] tracking-tight sm:text-7xl">
          The archive
          <span className="block text-[#e2a33a]">had a year.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-[#e7dccb]">
          react-native-zip-archive turned eleven in August. 2026 is the year
          downloads more than doubled, the New Architecture landed, and zip
          extraction got stricter about where files are allowed to go.
        </p>
      </div>
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#221910]/80 p-5">
        <div className="zipper-track mb-4 h-2 rounded-full opacity-80" />
        <dl className="grid grid-cols-3 gap-3 text-center">
          <Stat label="Downloads" value={formatCompact(snapshot.downloads2026)} />
          <Stat label="Releases" value={String(snapshot.githubReleases)} />
          <Stat label="Latest" value={snapshot.latest} />
        </dl>
        <Button
          className="mt-5 h-11 w-full bg-[#e2a33a] text-[#1a120c] hover:bg-[#f0b654]"
          onClick={onOpen}
        >
          Open the 2026 archive
        </Button>
      </div>
    </section>
  );
}

function DownloadsSlide() {
  return (
    <section className="flex flex-1 flex-col justify-center">
      <Kicker>npm · through {snapshot.downloadsThrough}</Kicker>
      <p className="mt-4 font-heading text-6xl leading-none tracking-tight text-[#e2a33a] sm:text-8xl">
        {formatCount(snapshot.downloads2026)}
      </p>
      <h2 className="mt-4 font-heading text-3xl sm:text-4xl">downloads this year</h2>
      <p className="mt-4 max-w-xl text-lg leading-8 text-[#e7dccb]">
        That is every install of react-native-zip-archive from 1 January through
        24 December. The same stretch of 2025 recorded{" "}
        {formatCount(snapshot.downloads2025SameWindow)}.
      </p>
      <p className="mt-6 font-mono text-sm text-[#cbbba6]">
        Last seven days alone: {formatCount(snapshot.lastWeekDownloads)}
      </p>
    </section>
  );
}

function GrowthSlide() {
  return (
    <section className="flex flex-1 flex-col justify-center">
      <Kicker>Compared with 2025</Kicker>
      <p className="mt-4 font-heading text-7xl leading-none text-[#e36a45] sm:text-8xl">
        {snapshot.growth.toFixed(2)}×
      </p>
      <h2 className="mt-4 font-heading text-3xl sm:text-4xl">
        more than double last year
      </h2>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <CompareCard
          label="Average day, 2025"
          value={formatCount(snapshot.dailyAvg2025)}
        />
        <CompareCard
          label="Average day, 2026"
          value={formatCount(snapshot.dailyAvg2026)}
        />
      </div>
      <p className="mt-6 max-w-xl text-base leading-7 text-[#e7dccb]">
        The first day above 10,000 downloads arrived on {snapshot.firstTenThousandDay}.
        January had averaged about 4,300 a day. July averaged about 15,100.
      </p>
    </section>
  );
}

function MonthSlide({ maxMonth }: { maxMonth: number }) {
  return (
    <section className="flex flex-1 flex-col">
      <Kicker>Month by month</Kicker>
      <h2 className="mt-3 font-heading text-3xl sm:text-4xl">
        July carried the year
      </h2>
      <p className="mt-2 text-base leading-7 text-[#e7dccb]">
        {formatCount(snapshot.busiestMonthDownloads)} downloads. May is when the
        line jumped, the same month 8.0 shipped.
      </p>
      <div className="mt-5 flex items-end gap-1 sm:gap-2">
        {monthlyDownloads.map((month) => {
          const height = Math.max(12, Math.round((month.downloads / maxMonth) * 180));
          const peak = month.downloads === maxMonth;
          return (
            <div key={month.month} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <div
                className={`w-full rounded-t-md ${
                  peak ? "bg-[#e2a33a]" : "bg-[#7eb8a4]"
                } ${month.partial ? "opacity-70" : ""}`}
                style={{ height }}
                title={`${month.month}: ${formatCount(month.downloads)}`}
              />
              <span className="font-mono text-[10px] text-[#cbbba6] sm:text-xs">
                {month.month}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 font-mono text-xs text-[#cbbba6]">
        December is counted through the 24th. Hover or tap a bar for the exact total.
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs text-[#e7dccb] sm:grid-cols-3">
        {monthlyDownloads.map((month) => (
          <li key={month.month}>
            {month.month} {formatCompact(month.downloads)}
          </li>
        ))}
      </ul>
    </section>
  );
}

function PeakSlide() {
  return (
    <section className="flex flex-1 flex-col justify-center">
      <Kicker>Busiest day</Kicker>
      <p className="mt-4 font-heading text-5xl leading-none sm:text-7xl">
        {snapshot.peakDay}
      </p>
      <p className="mt-4 font-heading text-4xl text-[#e2a33a] sm:text-6xl">
        {formatCount(snapshot.peakDayDownloads)}
      </p>
      <h2 className="mt-3 font-heading text-3xl">downloads in one day</h2>
      <p className="mt-4 max-w-xl text-lg leading-8 text-[#e7dccb]">
        The 2025 peak was {formatCount(snapshot.peakDayDownloads2025)} on{" "}
        {snapshot.peakDay2025}. Mid-June 2026 kept stacking days above 24,000.
      </p>
      <p className="mt-6 font-mono text-sm text-[#cbbba6]">
        Weekdays did the work. Wednesday averaged 14,673 downloads. Sunday
        averaged 3,697.
      </p>
    </section>
  );
}

function VersionSlide() {
  return (
    <section className="flex flex-1 flex-col">
      <Kicker>Install mix · {snapshot.lastWeekRange}</Kicker>
      <h2 className="mt-3 font-heading text-3xl sm:text-5xl">
        Most installs still opened 7.x
      </h2>
      <p className="mt-3 max-w-xl text-base leading-7 text-[#e7dccb]">
        In the last measured week, 59.2% of downloads were still on the 7 line.
        That is why 7.1.2 and 7.1.3 shipped security and compile fixes beside 9.x.
      </p>
      <ul className="mt-6 space-y-3">
        {lastWeekVersions.map((row) => (
          <li key={row.label}>
            <div className="mb-1 flex items-baseline justify-between gap-3">
              <span className="font-medium">{row.label}</span>
              <span className="font-mono text-sm text-[#cbbba6]">
                {row.share}% · {formatCount(row.downloads)}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#e2a33a]"
                style={{ width: `${row.share}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {topLastWeekPackages.map((row) => (
          <div
            key={row.version}
            className="rounded-xl border border-white/10 bg-[#221910]/70 px-3 py-3"
          >
            <p className="font-mono text-sm text-[#e2a33a]">{row.version}</p>
            <p className="mt-1 font-heading text-xl">{formatCount(row.downloads)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReleaseSlide() {
  return (
    <section className="flex flex-1 flex-col">
      <Kicker>Fifteen GitHub releases</Kicker>
      <h2 className="mt-3 font-heading text-3xl sm:text-4xl">
        From 7.1 to 9.5.3
      </h2>
      <p className="mt-2 text-base leading-7 text-[#e7dccb]">
        April restarted the 7 line. May moved the library onto TurboModules.
        July through October hardened zip, unzip, and the release pipeline.
      </p>
      <ol className="mt-4 space-y-2 pr-1">
        {releases.map((release) => (
          <li
            key={release.version}
            className="grid grid-cols-[4.5rem_4.2rem_1fr] items-baseline gap-2 rounded-lg border border-white/8 bg-[#221910]/55 px-3 py-2"
          >
            <span className="font-mono text-sm text-[#e2a33a]">{release.version}</span>
            <span className="font-mono text-xs text-[#cbbba6]">{release.date}</span>
            <span className="text-sm leading-5 text-[#f6efe4]">{release.note}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SecuritySlide() {
  return (
    <section className="flex flex-1 flex-col justify-center">
      <Kicker>The security chapter</Kicker>
      <h2 className="mt-3 font-heading text-4xl leading-tight sm:text-5xl">
        Zip Slip, then the symlink report
      </h2>
      <ol className="mt-6 space-y-4">
        <TimelineItem
          when="20 Feb"
          who="@trustytrojan"
          text="Reported that zip(string[]) behaved differently across platforms. iOS was dropping directory contents."
        />
        <TimelineItem
          when="23 Jun"
          who="@kimdu0"
          text="Reported that Android zip4j could extract a symlink whose target escaped the destination folder."
        />
        <TimelineItem
          when="17 Jul"
          who="9.0.0"
          text="Android extraction started rejecting Zip Slip paths that resolve outside the destination."
        />
        <TimelineItem
          when="23 Jul"
          who="9.0.2"
          text="Android stopped extracting symlink entries. iOS started adding directory items recursively."
        />
        <TimelineItem
          when="31 Aug"
          who="9.4.1 · 7.1.2"
          text="iOS full extract picked up the same Zip Slip and symlink checks. The 7.x line received a security backport."
        />
      </ol>
    </section>
  );
}

function ApiSlide() {
  return (
    <section className="flex flex-1 flex-col justify-center">
      <Kicker>What the API gained</Kicker>
      <h2 className="mt-3 font-heading text-4xl sm:text-5xl">
        More ways to pack, peek, and stop
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        <ApiCard title="compressionLevel" text="zip and zipWithPassword accept 0–9, plus named constants." />
        <ApiCard title="listContents" text="Read entry paths, sizes, and flags without extracting the archive." />
        <ApiCard title="entries" text="Unzip only the files you name. Directories include nested children." />
        <ApiCard title="cancel + AbortSignal" text="Stop in-flight work. Failures carry stable codes such as ERR_CANCELLED." />
        <ApiCard title="Published types" text="package.json points at index.d.ts, so TypeScript resolves the library." />
        <ApiCard title="Interop gate" text="Non-password zips must extract with Node unzipper and Java ZipInputStream." />
      </ul>
    </section>
  );
}

function PeopleSlide() {
  return (
    <section className="flex flex-1 flex-col">
      <Kicker>People on the repo</Kicker>
      <h2 className="mt-3 font-heading text-3xl sm:text-4xl">
        One maintainer, a handful of sharp reports
      </h2>
      <p className="mt-2 text-base leading-7 text-[#e7dccb]">
        @plrthink authored {snapshot.maintainerCommits} of {snapshot.masterCommits}{" "}
        commits that landed on master in 2026. Six community issues opened this
        year. All six are closed, and the repository has no open issues today.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <h3 className="font-mono text-xs tracking-[0.18em] text-[#e2a33a] uppercase">
            Patches merged
          </h3>
          <ul className="mt-2 space-y-2">
            {communityPatches.map((person) => (
              <li key={person.handle} className="rounded-lg bg-[#221910]/70 px-3 py-2">
                <p className="font-medium">@{person.handle}</p>
                <p className="text-sm text-[#cbbba6]">{person.work}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs tracking-[0.18em] text-[#e2a33a] uppercase">
            Issues that moved the code
          </h3>
          <ul className="mt-2 space-y-2">
            {issueReporters.map((person) => (
              <li key={person.handle + person.issue} className="rounded-lg bg-[#221910]/70 px-3 py-2">
                <p className="font-medium">@{person.handle}</p>
                <p className="text-sm text-[#cbbba6]">{person.issue}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CadenceSlide() {
  return (
    <section className="flex flex-1 flex-col justify-center">
      <Kicker>How the work moved</Kicker>
      <h2 className="mt-3 font-heading text-4xl sm:text-5xl">
        Quiet winter, busy summer
      </h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <CompareCard label="Commits on master" value={String(snapshot.masterCommits)} />
        <CompareCard label="Pull requests merged" value={`${snapshot.pullRequestsMerged} of ${snapshot.pullRequestsOpened}`} />
        <CompareCard label="Dependabot pull requests" value={String(snapshot.dependabotPullRequests)} />
        <CompareCard label="Stars · forks" value={`${snapshot.stars} · ${snapshot.forks}`} />
      </div>
      <p className="mt-6 max-w-xl text-base leading-7 text-[#e7dccb]">
        The last release is {snapshot.latest}, published {snapshot.latestReleased}.
        npm still lists {snapshot.dependents} dependent packages. Eight Dependabot
        pull requests remain open. Publishing now uses OIDC trusted publishing,
        and a commit has to already be on master before a release goes out.
      </p>
    </section>
  );
}

function SummarySlide({
  shareState,
  onShare,
  onReplay,
}: {
  shareState: "idle" | "copied" | "shared";
  onShare: () => void;
  onReplay: () => void;
}) {
  return (
    <section className="flex flex-1 flex-col justify-center">
      <div className="rounded-3xl border border-[#e2a33a]/40 bg-[#221910] p-5 sm:p-7">
        <Kicker>The 2026 card</Kicker>
        <h2 className="mt-3 font-heading text-4xl leading-none sm:text-5xl">
          react-native-zip-archive
        </h2>
        <dl className="mt-6 grid grid-cols-2 gap-4">
          <Stat label="Downloads" value={formatCompact(snapshot.downloads2026)} />
          <Stat label="Vs 2025" value={`${snapshot.growth.toFixed(2)}×`} />
          <Stat label="Peak day" value={formatCompact(snapshot.peakDayDownloads)} />
          <Stat label="Latest" value={snapshot.latest} />
        </dl>
        <p className="mt-5 text-sm leading-6 text-[#e7dccb]">
          Snapshot as of {snapshot.asOf}. Downloads run through{" "}
          {snapshot.downloadsThrough}. Sources: the npm downloads API and the
          public GitHub repository.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button
            className="h-11 min-h-11 flex-1 bg-[#e2a33a] text-[#1a120c] hover:bg-[#f0b654]"
            onClick={onShare}
          >
            {shareState === "copied"
              ? "Link copied"
              : shareState === "shared"
                ? "Shared"
                : "Share this year"}
          </Button>
          <Button
            variant="outline"
            className="h-11 min-h-11 flex-1 border-white/20 bg-transparent text-[#f6efe4] hover:bg-white/10"
            onClick={onReplay}
          >
            Watch it again
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <a className="text-[#e2a33a] underline-offset-4 hover:underline" href={snapshot.githubUrl}>
            GitHub
          </a>
          <a className="text-[#e2a33a] underline-offset-4 hover:underline" href={snapshot.npmUrl}>
            npm
          </a>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[11px] tracking-[0.16em] text-[#cbbba6] uppercase">
        {label}
      </dt>
      <dd className="mt-1 font-heading text-2xl sm:text-3xl">{value}</dd>
    </div>
  );
}

function CompareCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#221910]/75 px-4 py-4">
      <p className="font-mono text-[11px] tracking-[0.16em] text-[#cbbba6] uppercase">
        {label}
      </p>
      <p className="mt-2 font-heading text-3xl">{value}</p>
    </div>
  );
}

function TimelineItem({
  when,
  who,
  text,
}: {
  when: string;
  who: string;
  text: string;
}) {
  return (
    <li className="grid grid-cols-[4.5rem_1fr] gap-3">
      <span className="font-mono text-xs text-[#e2a33a]">{when}</span>
      <div>
        <p className="font-medium">{who}</p>
        <p className="text-sm leading-6 text-[#cbbba6]">{text}</p>
      </div>
    </li>
  );
}

function ApiCard({ title, text }: { title: string; text: string }) {
  return (
    <li className="rounded-2xl border border-white/10 bg-[#221910]/75 px-4 py-4">
      <p className="font-mono text-sm text-[#e2a33a]">{title}</p>
      <p className="mt-1 text-sm leading-6 text-[#e7dccb]">{text}</p>
    </li>
  );
}
