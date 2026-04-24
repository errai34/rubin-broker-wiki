import type {BrokerRecord} from '../lib/brokerTypes';

const brokers: BrokerRecord[] = [
  {
    "title": "ALeRCE",
    "slug": "/brokers/alerce",
    "summary": "Dynamic catalog and broker for aggregated, cross-matched, annotated, and classified alert light curves.",
    "status_summary": "ALeRCE is a full-stream broker with strong public evidence for crossmatched light curves and two-stage classification; packet-level user access is less explicit than catalog access.",
    "aliases": [
      "Automatic Learning for the Rapid Classification of Events"
    ],
    "website": "https://alerce.science",
    "github": [
      {
        "label": "alercebroker GitHub organization",
        "url": "https://github.com/alercebroker"
      },
      {
        "label": "alerce_client",
        "url": "https://github.com/alercebroker/alerce_client"
      },
      {
        "label": "pipeline",
        "url": "https://github.com/alercebroker/pipeline"
      }
    ],
    "docs": [
      {
        "label": "ALeRCE homepage",
        "url": "https://alerce.science"
      },
      {
        "label": "Rubin alerts and brokers overview",
        "url": "https://rubinobs.org/for-scientists/data-products/alerts-and-brokers"
      }
    ],
    "papers": [],
    "api_reference": [],
    "access_methods": [
      "Web UI",
      "API",
      "Python client",
      "Direct database queries"
    ],
    "open_source": "verified-yes",
    "provides_cutouts": "likely-yes",
    "provides_crossmatch": "verified-yes",
    "provides_classification": "verified-yes",
    "raw_alert_packet_access": "open-question",
    "bulk_download": "open-question",
    "science_tags": [
      "lensed-agn",
      "anomalous-transients",
      "variable-stars"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "ALeRCE is strongest as an object-centric dynamic catalog: early stamp CNN, later light-curve random forest, crossmatches, features, and probability tables."
  },
  {
    "title": "AMPEL",
    "slug": "/brokers/ampel",
    "summary": "Modular platform for real-time and offline alert processing with explicit provenance tracking.",
    "status_summary": "AMPEL is a full-stream Rubin broker and a well-documented processing framework; public end-user Rubin products are less concrete than the framework internals.",
    "aliases": [
      "Alert Management, Photometry, and Evaluation of Light Curves"
    ],
    "website": "https://ampelproject.github.io/",
    "github": [
      {
        "label": "Ampel-interface",
        "url": "https://github.com/AmpelProject/Ampel-interface"
      },
      {
        "label": "Ampel-core",
        "url": "https://github.com/AmpelProject/Ampel-core"
      }
    ],
    "docs": [
      {
        "label": "AMPEL documentation",
        "url": "https://ampelproject.github.io/"
      },
      {
        "label": "Rubin alerts and brokers overview",
        "url": "https://rubinobs.org/for-scientists/data-products/alerts-and-brokers"
      }
    ],
    "papers": [
      {
        "label": "AMPEL paper (A&A 2019)",
        "url": "https://doi.org/10.1051/0004-6361/201935634"
      }
    ],
    "api_reference": [],
    "access_methods": [
      "Python packages",
      "Plugin framework",
      "Real-time or offline pipelines"
    ],
    "open_source": "verified-yes",
    "provides_cutouts": "open-question",
    "provides_crossmatch": "open-question",
    "provides_classification": "open-question",
    "raw_alert_packet_access": "open-question",
    "bulk_download": "open-question",
    "science_tags": [
      "lensed-sne",
      "anomalous-transients"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "AMPEL is best read as a provenance-aware alert-processing framework: powerful for custom channels, less like a single public broker catalog."
  },
  {
    "title": "ANTARES",
    "slug": "/brokers/antares",
    "summary": "Real-time broker that adds contextual value from multiwavelength catalogs and event history.",
    "status_summary": "ANTARES is a full-stream broker with a clear locus, filter, and context model; public docs are stronger on filters and tags than on one fixed taxonomy.",
    "aliases": [
      "Arizona-NOIRLab Temporal Analysis and Response to Events System"
    ],
    "website": "https://antares.noirlab.edu/",
    "github": [
      {
        "label": "ANTARES broker GitLab repo",
        "url": "https://gitlab.com/nsf-noirlab/csdc/antares/antares"
      }
    ],
    "docs": [
      {
        "label": "ANTARES website",
        "url": "https://antares.noirlab.edu/"
      },
      {
        "label": "Rubin alerts and brokers overview",
        "url": "https://rubinobs.org/for-scientists/data-products/alerts-and-brokers"
      }
    ],
    "papers": [],
    "api_reference": [],
    "access_methods": [
      "Web portal",
      "API",
      "Python client",
      "Filter substreams"
    ],
    "open_source": "verified-yes",
    "provides_cutouts": "open-question",
    "provides_crossmatch": "verified-yes",
    "provides_classification": "open-question",
    "raw_alert_packet_access": "open-question",
    "bulk_download": "open-question",
    "science_tags": [
      "lensed-agn",
      "anomalous-transients",
      "variable-stars"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "ANTARES is locus- and filter-centric: alerts become contextual object records with tags, properties, catalog matches, and user-defined substreams."
  },
  {
    "title": "Babamul",
    "slug": "/brokers/babamul",
    "summary": "Lightweight, open-source broker that restructures the alert stream into smaller science-ready channels.",
    "status_summary": "Babamul is a full-stream broker focused on channelized, science-ready subsets and local inference; public field-level schemas are still sparse.",
    "aliases": [
      "Babamul Broker"
    ],
    "website": "https://babamul.caltech.edu/",
    "github": [
      {
        "label": "babamul/babamul",
        "url": "https://github.com/babamul/babamul"
      }
    ],
    "docs": [
      {
        "label": "Babamul documentation",
        "url": "https://docs.babamul.dev/"
      },
      {
        "label": "Rubin alerts and brokers overview",
        "url": "https://rubinobs.org/for-scientists/data-products/alerts-and-brokers"
      }
    ],
    "papers": [],
    "api_reference": [],
    "access_methods": [
      "Focused channels",
      "Streaming subsets",
      "Python tooling"
    ],
    "open_source": "verified-yes",
    "provides_cutouts": "open-question",
    "provides_crossmatch": "likely-yes",
    "provides_classification": "likely-yes",
    "raw_alert_packet_access": "likely-no",
    "bulk_download": "open-question",
    "science_tags": [
      "lensed-sne",
      "anomalous-transients"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "Babamul is channel-centric: it aims to turn the full Rubin alert stream into smaller science-ready streams that local tools and inference workflows can consume."
  },
  {
    "title": "Fink",
    "slug": "/brokers/fink",
    "summary": "Community-driven broker with catalogue and stream crossmatches, feature engineering, and machine-learning enrichment.",
    "status_summary": "Fink is a full-stream broker with strong public docs for enrichment, streaming, APIs, and bulk transfer; Rubin full-packet details remain slightly cautious in this guide.",
    "aliases": [
      "Fink broker"
    ],
    "website": "https://fink-broker.org/",
    "github": [
      {
        "label": "astrolabsoftware/fink-broker",
        "url": "https://github.com/astrolabsoftware/fink-broker"
      },
      {
        "label": "astrolabsoftware/fink-science",
        "url": "https://github.com/astrolabsoftware/fink-science"
      },
      {
        "label": "astrolabsoftware/fink-client",
        "url": "https://github.com/astrolabsoftware/fink-client"
      }
    ],
    "docs": [
      {
        "label": "Fink homepage",
        "url": "https://fink-broker.org/"
      },
      {
        "label": "Fink documentation",
        "url": "https://fink-broker.readthedocs.io/en/latest/"
      }
    ],
    "papers": [
      {
        "label": "Fink paper (arXiv:2404.08798)",
        "url": "https://arxiv.org/abs/2404.08798"
      }
    ],
    "api_reference": [
      {
        "label": "Fink data-transfer docs",
        "url": "https://fink-broker.readthedocs.io/en/latest/services/data_transfer/"
      }
    ],
    "access_methods": [
      "Web portal",
      "API",
      "Kafka stream",
      "Python client"
    ],
    "open_source": "verified-yes",
    "provides_cutouts": "likely-yes",
    "provides_crossmatch": "verified-yes",
    "provides_classification": "verified-yes",
    "raw_alert_packet_access": "likely-yes",
    "bulk_download": "verified-yes",
    "science_tags": [
      "lensed-agn",
      "lensed-sne",
      "anomalous-transients"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "Fink is alert-centric: it adds catalog matches, tags, engineered fields, and science-module scores while leaving final object interpretation to the user."
  },
  {
    "title": "Lasair",
    "slug": "/brokers/lasair",
    "summary": "Broker built around real-time SQL filters, light-curve features, intelligent crossmatch, and active alert streams.",
    "status_summary": "Lasair is a full-stream broker with clear SQL filtering, Sherlock sky-context classes, API/client access, and active Kafka filters; full-alert stream records are available for selected filters, but cutout images are excluded from those Kafka records.",
    "aliases": [
      "Lasair broker"
    ],
    "website": "https://lasair.lsst.ac.uk/",
    "github": [
      {
        "label": "lsst-uk/lasair_api",
        "url": "https://github.com/lsst-uk/lasair_api"
      },
      {
        "label": "lsst-uk/lasair-examples",
        "url": "https://github.com/lsst-uk/lasair-examples"
      }
    ],
    "docs": [
      {
        "label": "Lasair website",
        "url": "https://lasair.lsst.ac.uk/"
      },
      {
        "label": "Rubin alerts and brokers overview",
        "url": "https://rubinobs.org/for-scientists/data-products/alerts-and-brokers"
      }
    ],
    "papers": [],
    "api_reference": [
      {
        "label": "Lasair API client docs",
        "url": "https://lasair-lsst.readthedocs.io/en/main/core_functions/client.html"
      }
    ],
    "access_methods": [
      "Web UI",
      "API",
      "SQL filters",
      "Python client",
      "Kafka stream"
    ],
    "open_source": "likely-yes",
    "provides_cutouts": "verified-yes",
    "provides_crossmatch": "verified-yes",
    "provides_classification": "verified-yes",
    "raw_alert_packet_access": "likely-yes",
    "bulk_download": "open-question",
    "science_tags": [
      "lensed-sne",
      "anomalous-transients",
      "variable-stars"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "Lasair is filter- and context-centric: Sherlock turns host/catalog context into compact classes that users can query directly with SQL filters."
  },
  {
    "title": "Pitt-Google",
    "slug": "/brokers/pitt-google",
    "summary": "Cloud-based broker and data-distribution service built around scalable public access to LSST alert data.",
    "status_summary": "Pitt-Google is the clearest broker in this guide for packet fidelity, cutouts, Avro archives, and cloud-native machine access; some classifier examples are simulation-focused.",
    "aliases": [
      "Pitt Google Broker"
    ],
    "website": "https://pitt-broker.readthedocs.io/en/latest/",
    "github": [
      {
        "label": "pittgoogle-client",
        "url": "https://github.com/mwvgroup/pittgoogle-client"
      }
    ],
    "docs": [
      {
        "label": "Pitt-Google docs",
        "url": "https://pitt-broker.readthedocs.io/en/latest/"
      },
      {
        "label": "Pitt-Google client docs",
        "url": "https://mwvgroup.github.io/pittgoogle-client/"
      }
    ],
    "papers": [],
    "api_reference": [
      {
        "label": "pittgoogle-client docs",
        "url": "https://mwvgroup.github.io/pittgoogle-client/"
      }
    ],
    "access_methods": [
      "Python client",
      "Cloud storage",
      "Notebook demos"
    ],
    "open_source": "likely-yes",
    "provides_cutouts": "verified-yes",
    "provides_crossmatch": "open-question",
    "provides_classification": "likely-yes",
    "raw_alert_packet_access": "verified-yes",
    "bulk_download": "verified-yes",
    "science_tags": [
      "lensed-agn",
      "lensed-sne",
      "anomalous-transients"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "Pitt-Google is distribution-centric: it preserves original alert bytes and cutouts while exposing cloud archives, Pub/Sub topics, BigQuery tables, and derived products."
  },
  {
    "title": "POI Broker",
    "slug": "/brokers/poi-broker",
    "summary": "Downstream broker focused on variable-star light curves and their evolving properties.",
    "status_summary": "POI is a downstream, variable-star-focused broker with clear portal concepts; current public material frames it as a prototype rather than a mature Rubin service.",
    "aliases": [
      "Point of Interest Broker"
    ],
    "website": "https://poibroker.uantof.cl/help",
    "github": [],
    "docs": [
      {
        "label": "POI Broker help",
        "url": "https://poibroker.uantof.cl/help"
      },
      {
        "label": "Rubin Science Assembly, POI Broker",
        "url": "https://rubinobservatory.org/events/rubin-science-assembly-the-points-of-interest-broker"
      },
      {
        "label": "Rubin alerts and brokers overview",
        "url": "https://rubinobs.org/for-scientists/data-products/alerts-and-brokers"
      }
    ],
    "papers": [],
    "api_reference": [],
    "access_methods": [
      "Web portal",
      "Downstream subset from ANTARES",
      "Table export"
    ],
    "open_source": "open-question",
    "provides_cutouts": "verified-yes",
    "provides_crossmatch": "verified-yes",
    "provides_classification": "verified-yes",
    "raw_alert_packet_access": "likely-no",
    "bulk_download": "open-question",
    "science_tags": [
      "variable-stars"
    ],
    "confidence": "open-question",
    "last_updated": "2026-04-24",
    "notes": "POI is variable-star-centric: it starts from a filtered ANTARES stream and emphasizes complete light curves, feature histories, crossmatches, and cutout thumbnails."
  },
  {
    "title": "SNAPS",
    "slug": "/brokers/snaps",
    "summary": "Downstream broker focused on solar-system observations, derived properties, and outlier discovery.",
    "status_summary": "SNAPS is a downstream, solar-system-focused broker with a canonical paper and clear science role; public API and live-service details are still concise.",
    "aliases": [
      "Solar System Notification Alert Processing System"
    ],
    "website": "https://ui.adsabs.harvard.edu/abs/2023AJ....165..111T/abstract",
    "github": [],
    "docs": [
      {
        "label": "Rubin alerts and brokers overview",
        "url": "https://rubinobs.org/for-scientists/data-products/alerts-and-brokers"
      },
      {
        "label": "Rubin Science Assembly: The SNAPS Broker",
        "url": "https://rubinobservatory.org/events/rubin-science-assembly-the-snaps-broker"
      }
    ],
    "papers": [
      {
        "label": "Trilling et al. (2023)",
        "url": "https://ui.adsabs.harvard.edu/abs/2023AJ....165..111T/abstract"
      },
      {
        "label": "Gowanlock et al. (2024)",
        "url": "https://doi.org/10.3847/1538-3881/ad4da5"
      }
    ],
    "api_reference": [],
    "access_methods": [
      "Web portal",
      "API (planned)"
    ],
    "open_source": "open-question",
    "provides_cutouts": "open-question",
    "provides_crossmatch": "open-question",
    "provides_classification": "open-question",
    "raw_alert_packet_access": "likely-no",
    "bulk_download": "open-question",
    "science_tags": [
      "solar-system"
    ],
    "confidence": "likely-needs-confirmation",
    "last_updated": "2026-04-24",
    "notes": "SNAPS is solar-system-centric: it aggregates observations, derives physical and light-curve properties, and searches for unusual objects or populations."
  }
];

export default brokers;
