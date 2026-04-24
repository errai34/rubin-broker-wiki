import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ComparisonTable from '@site/src/components/ComparisonTable';
import styles from './comparison.module.css';

export default function ComparisonPage(): ReactNode {
  return (
    <Layout
      title="Broker Comparison"
      description="Filterable comparison table for Rubin/LSST alert brokers.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>Generated from broker frontmatter</p>
          <h1>Broker Comparison</h1>
          <p className={styles.lede}>
            This table stays intentionally compact. It is built from the same
            frontmatter that powers each broker page, so contributors only edit
            the broker page once.
          </p>
          <p className={styles.note}>
            For detail on product shape and access paths, read the{' '}
            <Link to="/rubin-interface">
              Rubin interface guide
            </Link>{' '}
            for the classifier, packet-access, and crossmatch distinctions that
            matter when choosing a broker workflow.
          </p>
        </section>

        <ComparisonTable />
      </main>
    </Layout>
  );
}
