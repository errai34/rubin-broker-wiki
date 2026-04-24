export type ConfidenceLevel =
  | 'verified'
  | 'likely-needs-confirmation'
  | 'open-question'
  | 'outdated-review';

export type ClaimState =
  | 'verified-yes'
  | 'verified-no'
  | 'likely-yes'
  | 'likely-no'
  | 'open-question'
  | 'outdated-review'
  | 'missing';

export interface LinkItem {
  label: string;
  url: string;
}

export interface BrokerRecord {
  title: string;
  slug: string;
  summary: string;
  status_summary: string;
  aliases: string[];
  website: string;
  github: LinkItem[];
  docs: LinkItem[];
  papers: LinkItem[];
  api_reference: LinkItem[];
  access_methods: string[];
  open_source: ClaimState;
  provides_cutouts: ClaimState;
  provides_crossmatch: ClaimState;
  provides_classification: ClaimState;
  raw_alert_packet_access: ClaimState;
  bulk_download: ClaimState;
  science_tags: string[];
  confidence: ConfidenceLevel;
  last_updated: string;
  notes: string;
}

export const confidenceMeta: Record<
  ConfidenceLevel,
  {label: string; tone: string; description: string}
> = {
  verified: {
    label: 'Verified',
    tone: 'verified',
    description: 'Backed by a cited source and safe to treat as confirmed.',
  },
  'likely-needs-confirmation': {
    label: 'Likely',
    tone: 'likely',
    description: 'Supported by public material, but not enough for a hard yes.',
  },
  'open-question': {
    label: 'Open question',
    tone: 'question',
    description: 'Still unresolved or conflicting.',
  },
  'outdated-review': {
    label: 'Review',
    tone: 'review',
    description: 'Could be stale and should be checked again.',
  },
};

export const claimStateMeta: Record<
  ClaimState,
  {label: string; tone: string; description: string}
> = {
  'verified-yes': {
    label: 'Yes',
    tone: 'verified',
    description: 'Confirmed by a cited source.',
  },
  'verified-no': {
    label: 'No',
    tone: 'negative',
    description: 'Confirmed absent by a cited source.',
  },
  'likely-yes': {
    label: 'Likely yes',
    tone: 'likely',
    description: 'Appears to be supported by public material.',
  },
  'likely-no': {
    label: 'Likely no',
    tone: 'likely',
    description: 'Probably absent based on public material.',
  },
  'open-question': {
    label: 'Open question',
    tone: 'question',
    description: 'No reliable answer yet.',
  },
  'outdated-review': {
    label: 'Review',
    tone: 'review',
    description: 'Potentially stale and should be refreshed.',
  },
  missing: {
    label: 'Missing',
    tone: 'muted',
    description: 'No sourced information has been added yet.',
  },
};

export const scienceTagMeta: Record<
  string,
  {label: string; path: string; description: string}
> = {
  'lensed-agn': {
    label: 'Lensed AGN',
    path: '/science-use-cases#lensed-agn',
    description: 'Uses long-baseline variability, filtering, and follow-up context.',
  },
  'lensed-sne': {
    label: 'Lensed SNe',
    path: '/science-use-cases#lensed-sne',
    description: 'Uses transient triage, cutouts, and fast access to candidates.',
  },
  'anomalous-transients': {
    label: 'Anomalous transients',
    path: '/science-use-cases#anomalous-transients',
    description: 'Uses novelty discovery, rich features, and flexible filtering.',
  },
  'variable-stars': {
    label: 'Variable stars',
    path: '/science-use-cases#variable-stars',
    description: 'Often uses light curves, classifications, and crossmatches.',
  },
  'solar-system': {
    label: 'Solar system',
    path: '/science-use-cases#solar-system',
    description: 'Uses moving-object support and fast alert access.',
  },
};

export const claimSortOrder: Record<ClaimState, number> = {
  'verified-yes': 0,
  'likely-yes': 1,
  'open-question': 2,
  missing: 3,
  'likely-no': 4,
  'verified-no': 5,
  'outdated-review': 6,
};

export const confidenceSortOrder: Record<ConfidenceLevel, number> = {
  verified: 0,
  'likely-needs-confirmation': 1,
  'open-question': 2,
  'outdated-review': 3,
};

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function isPositiveClaim(state: ClaimState): boolean {
  return state === 'verified-yes' || state === 'likely-yes';
}

export function summarizeClaim(state: ClaimState): string {
  switch (state) {
    case 'verified-yes':
      return 'Yes';
    case 'likely-yes':
      return 'Likely';
    case 'verified-no':
      return 'No';
    case 'likely-no':
      return 'Limited';
    case 'outdated-review':
      return 'Review';
    case 'open-question':
    case 'missing':
    default:
      return 'Unknown';
  }
}

export function firstLink(items: LinkItem[]): LinkItem | null {
  return items.length > 0 ? items[0] : null;
}
