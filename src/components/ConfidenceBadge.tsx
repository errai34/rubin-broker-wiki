import clsx from 'clsx';
import type {ConfidenceLevel} from '@site/src/lib/brokerTypes';
import {confidenceMeta} from '@site/src/lib/brokerTypes';

interface ConfidenceBadgeProps {
  level: ConfidenceLevel;
}

export default function ConfidenceBadge({level}: ConfidenceBadgeProps) {
  const meta = confidenceMeta[level];

  return (
    <span
      className={clsx('statusBadge', `statusBadge--${meta.tone}`)}
      title={meta.description}>
      {meta.label}
    </span>
  );
}
