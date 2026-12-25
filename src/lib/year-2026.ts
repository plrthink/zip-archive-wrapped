export const snapshot = {
  library: "react-native-zip-archive",
  repo: "mockingbot/react-native-zip-archive",
  githubUrl: "https://github.com/mockingbot/react-native-zip-archive",
  npmUrl: "https://www.npmjs.com/package/react-native-zip-archive",
  asOf: "25 Dec 2026",
  downloadsThrough: "24 Dec 2026",
  downloads2026: 3_913_449,
  downloads2025SameWindow: 1_686_593,
  growth: 2.32,
  dailyAvg2025: 4_711,
  dailyAvg2026: 10_931,
  firstTenThousandDay: "10 Mar 2026",
  peakDay: "18 Jun 2026",
  peakDayDownloads: 26_987,
  peakDay2025: "30 Jul 2025",
  peakDayDownloads2025: 13_419,
  busiestMonth: "July",
  busiestMonthDownloads: 468_028,
  mayDownloads: 449_694,
  januaryDownloads: 132_413,
  lastWeekDownloads: 67_475,
  lastWeekRange: "18–24 Dec 2026",
  lastMonthDownloads: 340_999,
  stars: 485,
  forks: 168,
  dependents: 34,
  latest: "9.5.3",
  latestReleased: "8 Oct 2026",
  githubReleases: 15,
  masterCommits: 64,
  maintainerCommits: 59,
  pullRequestsOpened: 59,
  pullRequestsMerged: 37,
  dependabotPullRequests: 19,
  openDependabotPullRequests: 8,
  communityIssuesOpened: 6,
  communityIssuesClosed: 6,
  openIssues: 0,
  created: "26 Aug 2015",
} as const;

export const monthlyDownloads = [
  { month: "Jan", downloads: 132_413, partial: false },
  { month: "Feb", downloads: 143_857, partial: false },
  { month: "Mar", downloads: 192_505, partial: false },
  { month: "Apr", downloads: 261_340, partial: false },
  { month: "May", downloads: 449_694, partial: false },
  { month: "Jun", downloads: 459_616, partial: false },
  { month: "Jul", downloads: 468_028, partial: false },
  { month: "Aug", downloads: 459_984, partial: false },
  { month: "Sep", downloads: 345_013, partial: false },
  { month: "Oct", downloads: 362_209, partial: false },
  { month: "Nov", downloads: 361_587, partial: false },
  { month: "Dec", downloads: 277_203, partial: true },
] as const;

export const lastWeekVersions = [
  { label: "7.x", downloads: 39_958, share: 59.2 },
  { label: "9.x", downloads: 14_352, share: 21.3 },
  { label: "8.x", downloads: 7_501, share: 11.1 },
  { label: "6.x and older", downloads: 5_664, share: 8.4 },
] as const;

export const topLastWeekPackages = [
  { version: "7.0.2", downloads: 16_204 },
  { version: "7.1.1", downloads: 13_514 },
  { version: "9.5.3", downloads: 9_485 },
  { version: "8.0.1", downloads: 7_490 },
] as const;

export const releases = [
  { version: "7.1.0", date: "12 Apr", note: "Compression level, iOS AES folder zips" },
  { version: "7.1.1", date: "5 May", note: "Android compressionLevel compile fix" },
  { version: "8.0.0", date: "17 May", note: "TurboModule and New Architecture" },
  { version: "8.0.1", date: "19 May", note: "RN 0.83+ iOS build fix, playgrounds" },
  { version: "9.0.0", date: "17 Jul", note: "Zip Slip guard, byte-weighted progress" },
  { version: "9.0.1", date: "21 Jul", note: "Close the zip before the promise resolves" },
  { version: "9.0.2", date: "23 Jul", note: "Skip symlinks, zip directories on iOS" },
  { version: "9.4.0", date: "16 Aug", note: "listContents, cancel, parity fixes" },
  { version: "9.4.1", date: "31 Aug", note: "iOS Zip Slip and symlink hardening" },
  { version: "7.1.2", date: "31 Aug", note: "Security backport for the 7.x line" },
  { version: "9.5.0", date: "4 Sep", note: "AbortSignal, types, interop gate" },
  { version: "9.5.1", date: "5 Sep", note: "v9 loads on old architecture" },
  { version: "9.5.2", date: "28 Sep", note: "README rewrite, 7.x security docs" },
  { version: "7.1.3", date: "28 Sep", note: "7.x Android compressionLevel fix" },
  { version: "9.5.3", date: "8 Oct", note: "Monotonic zip progress, missing-file errors" },
] as const;

export const communityPatches = [
  { handle: "superandrew213", work: "AES encryption for iOS folder zips" },
  { handle: "FerRiv3ra", work: "Android compressionLevel compile fix" },
  { handle: "jamesthomp", work: "Close the Android zip file before resolve" },
  { handle: "martinxsliu", work: "Compression level argument, merged in April" },
  { handle: "pSapien", work: "Android crash on a null rejection code" },
] as const;

export const issueReporters = [
  { handle: "trustytrojan", issue: "zip(string[]) dropped directory contents on iOS" },
  { handle: "mobilespot", issue: "Android build failed on compressionLevel" },
  { handle: "FerRiv3ra", issue: "Same Android switch-on-double compile break" },
  { handle: "SergiOnGit", issue: "iOS _methodQueue undeclared on RN 0.83+" },
  { handle: "kimdu0", issue: "Android zip4j symlink target escape" },
  { handle: "henryj", issue: "7.1.2 security backport failed to compile" },
] as const;

export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatCompact(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
  }
  if (value >= 10_000) {
    return `${Math.round(value / 1000)}k`;
  }
  return formatCount(value);
}
