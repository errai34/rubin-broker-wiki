import Link from '@docusaurus/Link';
import brokers from '@site/src/generated/brokers.generated';
import {scienceTagMeta, summarizeClaim} from '@site/src/lib/brokerTypes';
import styles from './BrokerDirectory.module.css';

export default function BrokerDirectory() {
  return (
    <div className={styles.grid}>
      {brokers.map((broker) => (
        <article key={broker.slug} className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h3 className={styles.title}>
                <Link to={broker.slug}>{broker.title}</Link>
              </h3>
              <p className={styles.summary}>{broker.summary}</p>
            </div>
          </div>
          <dl className={styles.quickFacts}>
            <div>
              <dt>Cutouts</dt>
              <dd>
                {summarizeClaim(broker.provides_cutouts)}
              </dd>
            </div>
            <div>
              <dt>Crossmatch</dt>
              <dd>
                {summarizeClaim(broker.provides_crossmatch)}
              </dd>
            </div>
            <div>
              <dt>Classification</dt>
              <dd>
                {summarizeClaim(broker.provides_classification)}
              </dd>
            </div>
          </dl>
          <p className={styles.notes}>{broker.notes}</p>
          <div className={styles.footer}>
            <div className={styles.tags}>
              {broker.science_tags.map((tag) => (
                <Link
                  key={tag}
                  className={styles.tag}
                  to={scienceTagMeta[tag]?.path ?? '/science-use-cases'}>
                  {scienceTagMeta[tag]?.label ?? tag}
                </Link>
              ))}
            </div>
            <Link className={styles.moreLink} to={broker.slug}>
              Open page
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
