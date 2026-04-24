import clsx from 'clsx';
import type {ClaimState} from '@site/src/lib/brokerTypes';
import {claimStateMeta} from '@site/src/lib/brokerTypes';

interface ClaimPillProps {
  state: ClaimState;
}

export default function ClaimPill({state}: ClaimPillProps) {
  const meta = claimStateMeta[state];

  return (
    <span
      className={clsx('statusBadge', `statusBadge--${meta.tone}`)}
      title={meta.description}>
      {meta.label}
    </span>
  );
}
