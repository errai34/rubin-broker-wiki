import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import brokers from '@site/src/generated/brokers.generated';
import styles from './index.module.css';

const scienceAreas = [
  'lensed AGN',
  'lensed supernovae',
  'unusual transients',
  'variable stars',
  'solar-system objects',
];

const quickStarts = [
  {
    title: 'Fit the broker to the science case',
    description:
      'Start from the kind of object you care about. The site covers lenses, unusual transients, variable stars, and solar-system objects.',
    href: '/science-use-cases',
  },
  {
    title: 'Look past yes/no answers',
    description:
      'A broker saying it has “classification” or “crossmatches” is only a start. The useful question is what information you actually get back.',
    href: '/rubin-interface',
  },
  {
    title: 'Use the same vocabulary',
    description:
      'The glossary explains repeated terms like alert packet, cutout, tag, archive, and object-level result.',
    href: '/glossary',
  },
  {
    title: 'Check the sources',
    description:
      'Each page links to the papers, docs, and repos behind the claims, so readers can check details without digging through the whole web.',
    href: '/sources',
  },
];

export default function Home(): ReactNode {
  return (
    <Layout
      title="Living Rubin Broker Wiki"
      description="A lightweight, editable comparison site for Rubin/LSST alert brokers.">
      <main>
        <section className={styles.intro}>
          <p className={styles.kicker}>Community-maintained science guide</p>
          <h1>Living Rubin broker wiki</h1>
          <p className={styles.lede}>
            A compact, source-backed guide for scientists comparing Rubin/LSST
            alert brokers. The goal is not to advertise brokers. It is to help
            users answer practical research questions quickly.
          </p>
          <p className={styles.supporting}>
            In practice, the first questions are usually simple: which broker
            helps with my targets, which one shows the images or original alert
            details, and which one gives enough context to decide what to follow
            up.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/comparison">
              Open broker comparison
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/rubin-interface">
              Read Rubin interface guide
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Start with the science</p>
            <h2>Questions this site is meant to answer</h2>
          </div>
          <div className={styles.simpleGrid}>
            {quickStarts.map((item) => (
              <article key={item.title} className={styles.simpleCard}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link className={styles.inlineLink} to={item.href}>
                  Open page
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Why details matter</p>
            <h2>Same word, different meaning</h2>
          </div>
          <div className={styles.textBlock}>
            <p>
              Broker pages often use the same words, but the details can be very
              different from broker to broker.
            </p>
            <ul>
              <li>
                A crossmatch might be a simple nearby catalog match, or it might
                include richer host-galaxy context.
              </li>
              <li>
                A classification might be one label, a list of possible labels
                with scores, or a tag from a broker filter.
              </li>
              <li>
                For unusual objects, seeing the images, original alert details, or
                model inputs can matter more than a single summary label.
              </li>
            </ul>
            <Link
              className={styles.inlineLink}
              to="/rubin-interface">
              Open the Rubin interface guide
            </Link>
            {' '}
            <Link
              className={styles.inlineLink}
              to="/glossary">
              Open the glossary
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Current scope</p>
            <h2>What is in the site now</h2>
          </div>
          <div className={styles.scope}>
            <p>
              The site currently covers {brokers.length} brokers and{' '}
              {scienceAreas.length} science areas: {scienceAreas.join(', ')}. The
              comparison table is for quick scanning; the broker pages explain
              what each broker receives from Rubin, what it adds, and how people
              can use it.
            </p>
            <p>
              Start with <Link to="/comparison">Comparison</Link>, then move to{' '}
              <Link to="/science-use-cases">Science Use Cases</Link> or{' '}
              <Link to="/brokers">Broker Pages</Link> depending on whether you are
              starting from the science goal or from a specific broker team.
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
