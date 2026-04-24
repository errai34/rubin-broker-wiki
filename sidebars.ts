import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  wikiSidebar: [
    'brokers/index',
    {
      type: 'category',
      label: 'Broker Profiles',
      collapsed: false,
      items: [
        'brokers/alerce',
        'brokers/ampel',
        'brokers/antares',
        'brokers/babamul',
        'brokers/fink',
        'brokers/lasair',
        'brokers/pitt-google',
        'brokers/snaps',
        'brokers/poi-broker',
      ],
    },
    'rubin-interface',
    'science-use-cases',
    'glossary',
    'sources/index',
    'sources/papers',
    'contributing',
  ],
};

export default sidebars;
