"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { PixelSponge, PixelSteps } from "@/components/pixel-sponge";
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
  const slideRef = useRef<HTMLElement | null>(null);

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
    slideRef.current?.scrollTo({ top: 0, left: 0 });
  }, [index]);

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
      className="relative flex h-dvh flex-col overflow-hidden bg-[#fbfbf8] text-[#1a1a1f]"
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
      <header className="relative z-20 grid shrink-0 grid-cols-[1fr_auto_auto] border-b border-[#e4e3de] pt-[env(safe-area-inset-top)]">
        <div className="flex items-center gap-2 border-r border-[#e4e3de] px-3 py-3 sm:px-5">
          <PixelSponge className="pixelated h-8 w-7" />
          <span className="text-sm font-medium sm:text-base">Zip Archive</span>
        </div>
        <p className="hidden items-center border-r border-[#e4e3de] px-5 text-sm sm:flex">
          2026 Wrapped
        </p>
        <p
          className="flex items-center px-3 text-sm tabular-nums sm:px-5"
          aria-live="polite"
        >
          {index + 1} / {SLIDE_COUNT}
        </p>
      </header>

      <div
        className="relative z-20 grid shrink-0 grid-cols-12 border-b border-[#e4e3de]"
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
            className={`h-2 border-r border-[#e4e3de] last:border-r-0 ${
              slide <= index ? "bg-[#ff8204]" : "bg-[#fbfbf8]"
            }`}
            onClick={() => goTo(slide)}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        className="absolute inset-y-0 left-0 z-10 w-[18%] bg-transparent"
        onClick={goPrev}
      />
      <button
        type="button"
        aria-label="Next slide"
        className="absolute inset-y-0 right-0 z-10 w-[18%] bg-transparent"
        onClick={goNext}
      />

      <main
        ref={slideRef}
        className="relative z-20 mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col overflow-y-auto border-x border-[#e4e3de]"
      >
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

      <footer className="relative z-20 grid shrink-0 grid-cols-2 border-t border-[#e4e3de] pb-[env(safe-area-inset-bottom)]">
        <Button
          variant="ghost"
          className="h-12 rounded-none border-r border-[#e4e3de] text-base font-medium hover:bg-[#f5f4ef]"
          onClick={goPrev}
          disabled={index === 0}
        >
          Back
        </Button>
        <Button
          className="h-12 rounded-none bg-[#0b0b0e] text-base font-medium text-[#fbfbf8] hover:bg-[#1a1a1f]"
          onClick={index === SLIDE_COUNT - 1 ? () => goTo(0) : goNext}
        >
          {index === 0 ? "Start" : index === SLIDE_COUNT - 1 ? "Replay" : "Next"}
        </Button>
      </footer>
    </div>
  );
}

function CoverSlide({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="relative flex flex-1 flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-8 text-center sm:px-10">
        <h1 className="max-w-3xl text-[40px] leading-none font-medium tracking-[-0.03em] sm:text-7xl">
          The archive had a year.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-6 text-[#5c5c66]">
          react-native-zip-archive turned eleven in August. Downloads more than
          doubled, and extraction got stricter about where files may land.
        </p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-6 border border-[#e4e3de] bg-white px-3 py-2 text-sm"
        >
          Open the 2026 archive
        </button>
      </div>
      <div className="relative border-t border-[#e4e3de]">
        <div className="absolute bottom-full left-3 sm:left-6">
          <PixelSponge className="pixelated h-28 w-24 sm:h-36 sm:w-28" />
        </div>
        <div className="absolute right-4 bottom-full hidden sm:block">
          <div className="mb-8 size-10 rotate-45 bg-[#ff5229]" />
        </div>
        <div className="flex items-end justify-between">
          <PixelSteps />
          <div className="hidden items-end sm:flex">
            <div className="h-12 w-12 bg-[#ff5229]" />
            <div className="h-24 w-16 bg-[#ffaf01]" />
          </div>
        </div>
        <dl className="grid grid-cols-3 border-t border-[#e4e3de]">
          <Stat label="Downloads" value={formatCompact(snapshot.downloads2026)} />
          <Stat label="Releases" value={String(snapshot.githubReleases)} />
          <Stat label="Latest" value={snapshot.latest} />
        </dl>
      </div>
    </section>
  );
}

function DownloadsSlide() {
  return (
    <SlideFrame kicker={`npm · through ${snapshot.downloadsThrough}`}>
      <p className="text-5xl leading-none font-medium tracking-[-0.03em] sm:text-7xl">
        {formatCount(snapshot.downloads2026)}
      </p>
      <h2 className="mt-4 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        downloads this year.
      </h2>
      <p className="mt-5 max-w-xl text-base leading-6 text-[#5c5c66]">
        Every install from 1 January through 24 December. The same stretch of
        2025 recorded {formatCount(snapshot.downloads2025SameWindow)}.
      </p>
      <p className="mt-6 text-sm text-[#5c5c66]">
        Last seven days: {formatCount(snapshot.lastWeekDownloads)}.
      </p>
    </SlideFrame>
  );
}

function GrowthSlide() {
  return (
    <SlideFrame kicker="Compared with 2025">
      <p className="text-6xl leading-none font-medium tracking-[-0.03em] sm:text-8xl">
        {snapshot.growth.toFixed(2)}×
      </p>
      <h2 className="mt-4 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        more than double last year.
      </h2>
      <div className="mt-8 grid border border-[#e4e3de] sm:grid-cols-2">
        <CompareCard
          label="Average day, 2025"
          value={formatCount(snapshot.dailyAvg2025)}
        />
        <CompareCard
          label="Average day, 2026"
          value={formatCount(snapshot.dailyAvg2026)}
        />
      </div>
      <p className="mt-6 max-w-xl text-base leading-6 text-[#5c5c66]">
        The first day above 10,000 downloads was {snapshot.firstTenThousandDay}.
        January averaged about 4,300 a day. July averaged about 15,100.
      </p>
    </SlideFrame>
  );
}

function MonthSlide({ maxMonth }: { maxMonth: number }) {
  return (
    <section className="flex flex-1 flex-col px-5 py-6 sm:px-8">
      <Kicker>Month by month</Kicker>
      <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        July carried the year.
      </h2>
      <p className="mt-3 max-w-xl text-base leading-6 text-[#5c5c66]">
        {formatCount(snapshot.busiestMonthDownloads)} downloads. May is when the
        line jumped, the same month 8.0 shipped.
      </p>
      <div className="mt-6 flex items-end gap-1 border-b border-[#e4e3de] pb-0">
        {monthlyDownloads.map((month) => {
          const height = Math.max(12, Math.round((month.downloads / maxMonth) * 168));
          const peak = month.downloads === maxMonth;
          return (
            <div key={month.month} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <div
                className={`w-full ${peak ? "bg-[#ff5229]" : "bg-[#ffaf01]"} ${
                  month.partial ? "opacity-60" : ""
                }`}
                style={{ height }}
                title={`${month.month}: ${formatCount(month.downloads)}`}
              />
              <span className="pb-2 text-[10px] text-[#5c5c66] sm:text-xs">
                {month.month}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-[#5c5c66]">
        December is counted through the 24th.
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-3">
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
    <SlideFrame kicker="Busiest day">
      <p className="text-4xl leading-none font-medium tracking-[-0.03em] sm:text-6xl">
        {snapshot.peakDay}
      </p>
      <p className="mt-4 text-5xl leading-none font-medium tracking-[-0.03em] sm:text-7xl">
        {formatCount(snapshot.peakDayDownloads)}
      </p>
      <h2 className="mt-4 text-3xl font-medium tracking-[-0.02em]">
        downloads in one day.
      </h2>
      <p className="mt-5 max-w-xl text-base leading-6 text-[#5c5c66]">
        The 2025 peak was {formatCount(snapshot.peakDayDownloads2025)} on{" "}
        {snapshot.peakDay2025}. Mid-June kept stacking days above 24,000.
      </p>
      <p className="mt-6 text-sm text-[#5c5c66]">
        Wednesday averaged 14,673 downloads. Sunday averaged 3,697.
      </p>
    </SlideFrame>
  );
}

function VersionSlide() {
  return (
    <section className="flex flex-1 flex-col px-5 py-6 sm:px-8">
      <Kicker>Install mix · {snapshot.lastWeekRange}</Kicker>
      <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        Most installs still opened 7.x.
      </h2>
      <p className="mt-3 max-w-xl text-base leading-6 text-[#5c5c66]">
        In the last measured week, 59.2% of downloads were still on the 7 line.
        That is why 7.1.2 and 7.1.3 shipped beside 9.x.
      </p>
      <ul className="mt-6 space-y-4">
        {lastWeekVersions.map((row) => (
          <li key={row.label}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium">{row.label}</span>
              <span className="text-[#5c5c66]">
                {row.share}% · {formatCount(row.downloads)}
              </span>
            </div>
            <div className="h-3 bg-[#f5f4ef]">
              <div className="h-full bg-[#ff8204]" style={{ width: `${row.share}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid grid-cols-2 border border-[#e4e3de] sm:grid-cols-4">
        {topLastWeekPackages.map((row) => (
          <div
            key={row.version}
            className="border-[#e4e3de] px-3 py-3 sm:border-r sm:last:border-r-0"
          >
            <p className="text-sm text-[#5c5c66]">{row.version}</p>
            <p className="mt-1 text-2xl font-medium">{formatCount(row.downloads)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReleaseSlide() {
  return (
    <section className="flex flex-1 flex-col px-5 py-6 sm:px-8">
      <Kicker>Fifteen GitHub releases</Kicker>
      <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        From 7.1 to 9.5.3.
      </h2>
      <p className="mt-3 max-w-xl text-base leading-6 text-[#5c5c66]">
        April restarted the 7 line. May moved the library onto TurboModules.
        July through October hardened zip and the release pipeline.
      </p>
      <ol className="mt-5 border-t border-[#e4e3de]">
        {releases.map((release) => (
          <li
            key={release.version}
            className="grid grid-cols-[4.5rem_4.2rem_1fr] items-baseline gap-2 border-b border-[#e4e3de] py-2.5"
          >
            <span className="text-sm font-medium">{release.version}</span>
            <span className="text-sm text-[#5c5c66]">{release.date}</span>
            <span className="text-sm leading-5">{release.note}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SecuritySlide() {
  return (
    <section className="flex flex-1 flex-col px-5 py-6 sm:px-8">
      <Kicker>The security chapter</Kicker>
      <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        Zip Slip, then the symlink report.
      </h2>
      <ol className="mt-6 border-t border-[#e4e3de]">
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
          who="9.4.1 and 7.1.2"
          text="iOS full extract picked up the same checks. The 7.x line received a security backport."
        />
      </ol>
    </section>
  );
}

function ApiSlide() {
  return (
    <section className="flex flex-1 flex-col px-5 py-6 sm:px-8">
      <Kicker>What the API gained</Kicker>
      <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        More ways to pack, peek, and stop.
      </h2>
      <ul className="mt-6 grid border-t border-l border-[#e4e3de] sm:grid-cols-2">
        <ApiCard title="compressionLevel" text="zip and zipWithPassword accept 0–9, plus named constants." />
        <ApiCard title="listContents" text="Read entry paths, sizes, and flags without extracting the archive." />
        <ApiCard title="entries" text="Unzip only the files you name. Directories include nested children." />
        <ApiCard title="cancel and AbortSignal" text="Stop in-flight work. Failures carry stable codes such as ERR_CANCELLED." />
        <ApiCard title="Published types" text="package.json points at index.d.ts, so TypeScript resolves the library." />
        <ApiCard title="Interop gate" text="Non-password zips must extract with Node unzipper and Java ZipInputStream." />
      </ul>
    </section>
  );
}

function PeopleSlide() {
  return (
    <section className="flex flex-1 flex-col px-5 py-6 sm:px-8">
      <Kicker>People on the repo</Kicker>
      <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        One maintainer, a handful of sharp reports.
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-6 text-[#5c5c66]">
        @plrthink authored {snapshot.maintainerCommits} of {snapshot.masterCommits}{" "}
        commits that landed on master in 2026. Six community issues opened this
        year. All six are closed, and the repository has no open issues today.
      </p>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="border-b border-[#e4e3de] pb-2 text-sm font-medium">
            Patches merged
          </h3>
          <ul>
            {communityPatches.map((person) => (
              <li key={person.handle} className="border-b border-[#e4e3de] py-2">
                <p className="font-medium">@{person.handle}</p>
                <p className="text-sm text-[#5c5c66]">{person.work}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="border-b border-[#e4e3de] pb-2 text-sm font-medium">
            Issues that moved the code
          </h3>
          <ul>
            {issueReporters.map((person) => (
              <li key={person.handle + person.issue} className="border-b border-[#e4e3de] py-2">
                <p className="font-medium">@{person.handle}</p>
                <p className="text-sm text-[#5c5c66]">{person.issue}</p>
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
    <SlideFrame kicker="How the work moved">
      <h2 className="text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
        Quiet winter, busy summer.
      </h2>
      <div className="mt-6 grid border border-[#e4e3de] sm:grid-cols-2">
        <CompareCard label="Commits on master" value={String(snapshot.masterCommits)} />
        <CompareCard
          label="Pull requests merged"
          value={`${snapshot.pullRequestsMerged} of ${snapshot.pullRequestsOpened}`}
        />
        <CompareCard
          label="Dependabot pull requests"
          value={String(snapshot.dependabotPullRequests)}
        />
        <CompareCard label="Stars and forks" value={`${snapshot.stars} and ${snapshot.forks}`} />
      </div>
      <p className="mt-6 max-w-xl text-base leading-6 text-[#5c5c66]">
        The last release is {snapshot.latest}, published {snapshot.latestReleased}.
        npm still lists {snapshot.dependents} dependent packages. Eight Dependabot
        pull requests remain open. Publishing uses OIDC trusted publishing, and a
        commit has to already be on master before a release goes out.
      </p>
    </SlideFrame>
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
    <section className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8">
        <div className="flex items-end gap-4">
          <PixelSponge className="pixelated h-24 w-20" />
          <div>
            <p className="text-sm text-[#5c5c66]">The 2026 card</p>
            <h2 className="mt-1 text-3xl font-medium tracking-[-0.02em] sm:text-5xl">
              react-native-zip-archive
            </h2>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-2 border-t border-l border-[#e4e3de]">
          <div className="border-r border-b border-[#e4e3de] px-3 py-4 sm:px-5">
            <dt className="text-sm text-[#5c5c66]">Downloads</dt>
            <dd className="mt-1 text-2xl font-medium sm:text-3xl">{formatCompact(snapshot.downloads2026)}</dd>
          </div>
          <div className="border-r border-b border-[#e4e3de] px-3 py-4 sm:px-5">
            <dt className="text-sm text-[#5c5c66]">Vs 2025</dt>
            <dd className="mt-1 text-2xl font-medium sm:text-3xl">{snapshot.growth.toFixed(2)}×</dd>
          </div>
          <div className="border-r border-b border-[#e4e3de] px-3 py-4 sm:px-5">
            <dt className="text-sm text-[#5c5c66]">Peak day</dt>
            <dd className="mt-1 text-2xl font-medium sm:text-3xl">{formatCompact(snapshot.peakDayDownloads)}</dd>
          </div>
          <div className="border-r border-b border-[#e4e3de] px-3 py-4 sm:px-5">
            <dt className="text-sm text-[#5c5c66]">Latest</dt>
            <dd className="mt-1 text-2xl font-medium sm:text-3xl">{snapshot.latest}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-[#5c5c66]">
          Snapshot as of {snapshot.asOf}. Downloads run through{" "}
          {snapshot.downloadsThrough}. Sources: the npm downloads API and the
          public GitHub repository.
        </p>
        <div className="mt-5 grid grid-cols-1 border border-[#e4e3de] sm:grid-cols-2">
          <Button
            className="h-12 rounded-none bg-[#0b0b0e] text-base text-[#fbfbf8] hover:bg-[#1a1a1f] sm:border-r sm:border-[#e4e3de]"
            onClick={onShare}
          >
            {shareState === "copied"
              ? "Link copied"
              : shareState === "shared"
                ? "Shared"
                : "Share this year"}
          </Button>
          <Button
            variant="ghost"
            className="h-12 rounded-none text-base hover:bg-[#f5f4ef]"
            onClick={onReplay}
          >
            Watch it again
          </Button>
        </div>
        <div className="mt-4 flex gap-5 text-sm">
          <a className="underline-offset-4 hover:underline" href={snapshot.githubUrl}>
            GitHub
          </a>
          <a className="underline-offset-4 hover:underline" href={snapshot.npmUrl}>
            npm
          </a>
        </div>
      </div>
      <div className="flex items-end justify-between border-t border-[#e4e3de]">
        <PixelSteps />
        <div className="mb-6 mr-6 hidden size-8 rotate-45 bg-[#ff5229] sm:block" />
      </div>
    </section>
  );
}

function SlideFrame({
  kicker,
  children,
}: {
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-1 flex-col justify-center px-5 py-8 sm:px-8">
      <Kicker>{kicker}</Kicker>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-[#5c5c66]">{children}</p>;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-r border-[#e4e3de] px-3 py-4 last:border-r-0 sm:px-5">
      <dt className="text-sm text-[#5c5c66]">{label}</dt>
      <dd className="mt-1 text-2xl font-medium sm:text-3xl">{value}</dd>
    </div>
  );
}

function CompareCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-[#e4e3de] px-4 py-4 sm:border-r sm:border-b sm:[&:nth-child(2n)]:border-r-0">
      <p className="text-sm text-[#5c5c66]">{label}</p>
      <p className="mt-2 text-3xl font-medium">{value}</p>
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
    <li className="grid grid-cols-[4.5rem_1fr] gap-3 border-b border-[#e4e3de] py-3">
      <span className="text-sm text-[#5c5c66]">{when}</span>
      <div>
        <p className="font-medium">{who}</p>
        <p className="text-sm leading-6 text-[#5c5c66]">{text}</p>
      </div>
    </li>
  );
}

function ApiCard({ title, text }: { title: string; text: string }) {
  return (
    <li className="border-r border-b border-[#e4e3de] px-4 py-4">
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm leading-6 text-[#5c5c66]">{text}</p>
    </li>
  );
}
