import Link from '@docusaurus/Link';
import {useState} from 'react';
import brokers from '@site/src/generated/brokers.generated';
import {
  claimSortOrder,
  firstLink,
  formatDate,
  isPositiveClaim,
  scienceTagMeta,
  summarizeClaim,
  type BrokerRecord,
} from '@site/src/lib/brokerTypes';
import styles from './ComparisonTable.module.css';

type FeatureFilter =
  | 'all'
  | 'cutouts'
  | 'crossmatch'
  | 'classification'
  | 'raw-packet'
  | 'bulk-download';

type SortField =
  | 'title'
  | 'last_updated'
  | 'provides_cutouts'
  | 'provides_crossmatch'
  | 'provides_classification'
  | 'raw_alert_packet_access'
  | 'bulk_download';

const featureOptions: Array<{value: FeatureFilter; label: string}> = [
  {value: 'all', label: 'Any feature set'},
  {value: 'cutouts', label: 'Has cutouts or likely'},
  {value: 'crossmatch', label: 'Has crossmatch or likely'},
  {value: 'classification', label: 'Has classifications or likely'},
  {value: 'raw-packet', label: 'Has raw packet access or likely'},
  {value: 'bulk-download', label: 'Has bulk access or likely'},
];

const sortOptions: Array<{value: SortField; label: string}> = [
  {value: 'title', label: 'Broker name'},
  {value: 'last_updated', label: 'Last updated'},
  {value: 'provides_cutouts', label: 'Cutouts'},
  {value: 'provides_crossmatch', label: 'Crossmatch'},
  {value: 'provides_classification', label: 'Classification'},
  {value: 'raw_alert_packet_access', label: 'Raw packet access'},
  {value: 'bulk_download', label: 'Bulk download'},
];

function featureMatch(broker: BrokerRecord, filter: FeatureFilter) {
  switch (filter) {
    case 'cutouts':
      return isPositiveClaim(broker.provides_cutouts);
    case 'crossmatch':
      return isPositiveClaim(broker.provides_crossmatch);
    case 'classification':
      return isPositiveClaim(broker.provides_classification);
    case 'raw-packet':
      return isPositiveClaim(broker.raw_alert_packet_access);
    case 'bulk-download':
      return isPositiveClaim(broker.bulk_download);
    default:
      return true;
  }
}

function sortBrokers(items: BrokerRecord[], field: SortField) {
  const sorted = [...items];

  sorted.sort((left, right) => {
    if (field === 'title') {
      return left.title.localeCompare(right.title);
    }

    if (field === 'last_updated') {
      return right.last_updated.localeCompare(left.last_updated);
    }

    return claimSortOrder[left[field]] - claimSortOrder[right[field]];
  });

  return sorted;
}

function renderLinks(items: BrokerRecord['github'] | BrokerRecord['docs']) {
  if (items.length === 0) {
    return <span className={styles.missing}>Missing</span>;
  }

  return (
    <div className={styles.linkStack}>
      {items.slice(0, 2).map((item) => (
        <a key={item.url} href={item.url}>
          {item.label}
        </a>
      ))}
    </div>
  );
}

export default function ComparisonTable() {
  const [query, setQuery] = useState('');
  const [scienceTag, setScienceTag] = useState('all');
  const [featureFilter, setFeatureFilter] = useState<FeatureFilter>('all');
  const [sortField, setSortField] = useState<SortField>('title');

  const filtered = sortBrokers(
    brokers.filter((broker) => {
      const normalizedQuery = query.trim().toLowerCase();
      const textMatch =
        normalizedQuery.length === 0 ||
        broker.title.toLowerCase().includes(normalizedQuery) ||
        broker.summary.toLowerCase().includes(normalizedQuery) ||
        broker.notes.toLowerCase().includes(normalizedQuery) ||
        broker.access_methods.some((method) =>
          method.toLowerCase().includes(normalizedQuery),
        );

      const scienceMatch =
        scienceTag === 'all' || broker.science_tags.includes(scienceTag);

      return (
        textMatch &&
        scienceMatch &&
        featureMatch(broker, featureFilter)
      );
    }),
    sortField,
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.controls}>
        <label className={styles.control}>
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="crossmatch, cutout, AGN, API"
          />
        </label>
        <label className={styles.control}>
          <span>Science case</span>
          <select
            value={scienceTag}
            onChange={(event) => setScienceTag(event.target.value)}>
            <option value="all">All science tags</option>
            {Object.entries(scienceTagMeta).map(([value, meta]) => (
              <option key={value} value={value}>
                {meta.label}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.control}>
          <span>Feature filter</span>
          <select
            value={featureFilter}
            onChange={(event) => setFeatureFilter(event.target.value as FeatureFilter)}>
            {featureOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.control}>
          <span>Sort by</span>
          <select
            value={sortField}
            onChange={(event) => setSortField(event.target.value as SortField)}>
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className={styles.resultCount}>
        Showing {filtered.length} of {brokers.length} brokers.
      </p>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Broker</th>
              <th>One-line summary</th>
              <th>Open source?</th>
              <th>Code repo</th>
              <th>Main paper / docs</th>
              <th>Access method</th>
              <th>Rubin alert packet access</th>
              <th>Postage stamps / cutouts</th>
              <th>Crossmatch</th>
              <th>Classification</th>
              <th>Bulk access / download</th>
              <th>Last updated</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((broker) => {
              const reference = firstLink(broker.papers) ?? firstLink(broker.docs);

              return (
                <tr key={broker.slug}>
                  <td>
                    <Link className={styles.brokerLink} to={broker.slug}>
                      {broker.title}
                    </Link>
                  </td>
                  <td>{broker.summary}</td>
                  <td>
                    {summarizeClaim(broker.open_source)}
                  </td>
                  <td>{renderLinks(broker.github)}</td>
                  <td>
                    {reference ? (
                      <a href={reference.url}>{reference.label}</a>
                    ) : (
                      <span className={styles.missing}>Missing</span>
                    )}
                  </td>
                  <td>{broker.access_methods.join(', ')}</td>
                  <td>
                    {summarizeClaim(broker.raw_alert_packet_access)}
                  </td>
                  <td>
                    {summarizeClaim(broker.provides_cutouts)}
                  </td>
                  <td>
                    {summarizeClaim(broker.provides_crossmatch)}
                  </td>
                  <td>
                    {summarizeClaim(broker.provides_classification)}
                  </td>
                  <td>
                    {summarizeClaim(broker.bulk_download)}
                  </td>
                  <td>{formatDate(broker.last_updated)}</td>
                  <td>{broker.notes}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          No brokers match the current filters. Clear one of the controls and try
          again.
        </div>
      ) : null}
    </div>
  );
}
