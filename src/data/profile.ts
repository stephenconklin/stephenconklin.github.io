export const profile = {
  name: 'Stephen Conklin',
  title: 'Geospatial Analyst & Developer',
  // The site's name, after the domain; also the home page title and the WebSite alternate name.
  site: 'Conklin Geospatial',
  location: 'Durango, Colorado',
  // Shown on the site through src/components/Email.astro, which keeps it out of the page source.
  email: 'steve@conklingeospatial.com',
  github: 'https://github.com/stephenconklin',
  intro:
    'Geospatial analyst, cartographer, and developer. Visualizing spatial data as maps and web apps, and building remote sensing workflows and research tools for satellite, aerial, and drone imagery.',
  // The About page intro, one string per paragraph.
  summary: [
    'I’m a geospatial analyst, cartographer, and developer in Durango, Colorado. I turn satellite, drone, and field data into maps, web apps, and documented, open-source tools that other people can use.',
    'After 20+ years building web and data systems, I now bring that engineering background to environmental work, including remote sensing research with G. Burch Fisher, Ph.D., an Associate Research Scientist at the University of Maryland Center for Environmental Science. I thrive on technical challenges, both at the keyboard and in the field, and I’m driven by projects that advance conservation and scientific discovery.',
  ],
};

// A bullet is plain text, or text with one phrase linked to its project page. `lead` sets that phrase in bold, and
// `more` adds a link after the text.
export type Point =
  | string
  | { text: string; link: { label: string; href: string }; lead?: boolean; more?: { label: string; href: string } };

export interface Job {
  role: string;
  org: string;
  when: string;
  projects?: { label: string; href: string }[];
  points: Point[];
}

export const experience: Job[] = [
  {
    role: 'Research Collaborator',
    org: 'With G. Burch Fisher, Ph.D., Associate Research Scientist, National Science Foundation–funded CGC-SCIPE program, University of Maryland Center for Environmental Science (UMCES)',
    when: '2026 – present',
    points: [
      {
        text: 'Engineered an 11-step Bash/Python pipeline for NASA Harmonized Landsat/Sentinel-2 (HLS 2.0) data, enabling reproducible time-series vegetation index analysis.',
        link: { label: '11-step Bash/Python pipeline', href: '/projects/hls-vi-pipeline/' },
      },
      'Delivered NetCDF datacubes of time-series phenology for BioSCape, a NASA-funded US–South Africa biodiversity project in the Greater Cape Floristic Region; the datacubes were used as model inputs for the project.',
      {
        text: 'Built and delivered the BioSCape Phenology Explorer, an interactive dashboard that lets scientists visually explore and navigate the project’s regions and phenology metrics, deployed on the NSF Jetstream2 research cloud.',
        link: { label: 'BioSCape Phenology Explorer', href: '/projects/bioscape-phenology-explorer/' },
      },
      {
        text: 'Created Jetstream2 Dashboard Deploy, an open-source desktop app and scripts that put research dashboards on the web with NSF Jetstream2, without needing Docker experience; wrote its step-by-step guide and made the tutorial video.',
        link: { label: 'Jetstream2 Dashboard Deploy', href: '/projects/jetstream2-dashboard-deploy/' },
      },
      {
        text: 'Built a per-pixel phenology pipeline producing CF-1.8 NetCDF and GeoParquet datacubes, metric maps, and interactive visualizations.',
        link: { label: 'per-pixel phenology pipeline', href: '/projects/vi-phenology/' },
      },
      {
        text: 'Mapping mountain laurel and rhododendron across Pennsylvania with leaf-off phenology, for ecologists and ornithologists mapping habitat.',
        link: { label: 'mountain laurel and rhododendron', href: '/projects/pa-mountain-laurel/' },
      },
    ],
  },
  {
    role: 'Geospatial Analyst & Developer',
    org: 'Conklin Geospatial, Durango, CO',
    when: '2026 – present',
    points: [
      {
        text: 'North Atlantic Right Whale Exposure Explorer: Built a scripted QGIS and GDAL pipeline of more than 40 steps that puts whale density, vessel traffic, fishing gear, offshore wind leases, and ocean temperature on one 5 km grid. Loaded the results into PostGIS and deployed an interactive MapLibre and FastAPI dashboard with 56 monthly grid layers, printable reports, and data downloads for any area a user draws.',
        link: { label: 'North Atlantic Right Whale Exposure Explorer', href: '/projects/rightwhale-exposure-explorer/' },
        lead: true,
        more: { label: 'Live dashboard', href: 'https://rightwhale.conklingeospatial.com/' },
      },
      {
        text: 'Wildfire Analysis Toolkit: Built a QGIS plugin that maps burn severity from before-and-after satellite imagery, checked against federal MTBS maps with substantial agreement across 17 fires. Hundreds of downloads from the official QGIS plugin repository.',
        link: { label: 'Wildfire Analysis Toolkit', href: '/projects/qgis-wildfire-analysis-toolkit/' },
        lead: true,
      },
      {
        text: 'QGIS Stacked Terrain Builder: Built a QGIS plugin that turns any elevation model into offset, stacked-paper terrain art. Hundreds of downloads from the official QGIS plugin repository.',
        link: { label: 'QGIS Stacked Terrain Builder', href: '/projects/qgis-stacked-terrain-builder/' },
        lead: true,
      },
      {
        text: 'PRISM Storm Analysis: Built Python and QGIS tools that total a storm’s precipitation over any watershed in the contiguous U.S. and check the result against rain gauges, streamflow, and snowpack.',
        link: { label: 'PRISM Storm Analysis', href: '/projects/prism-storm-analysis/' },
        lead: true,
      },
      {
        text: 'Dolores River Geomorphic Change Detection: Built an interactive 3D web map of erosion and deposition from drone surveys flown before and after a dam-release flood, using survey data from Jonathan Harvey, Ph.D., Fort Lewis College.',
        link: { label: 'Dolores River Geomorphic Change Detection', href: '/projects/dolores-river-change-detection/' },
        lead: true,
      },
    ],
  },
  {
    role: 'Teaching Assistant, GIS Programming and Web Mapping',
    org: 'Fort Lewis College, Durango, CO',
    when: 'Fall 2026',
    points: [
      'Trained students in GIS lab sessions on Python, data analysis, and ArcGIS workflows, and helped them troubleshoot their code and software errors.',
    ],
  },
  {
    role: 'Co-Investigator, Alpine Lake Water Quality',
    org: 'Fort Lewis College, Undergraduate Research',
    when: 'Fall 2025',
    projects: [{ label: 'More about this project', href: '/projects/alpine-lakes-water-quality/' }],
    points: [
      'Co-designed, as part of a three-person team, a study of seven lakes in Colorado’s San Juan Mountains, up to 12,700 feet, testing whether recreational use affects water quality.',
      'Did much of the sampling and lab work: measured water quality with YSI multiparameter meters and processed 56 samples, including field and lab blanks, for E. coli and total coliforms by membrane filtration, based on EPA Method 1603.1.',
      'Developed trail-use intensity metrics from AllTrails and Strava heatmap imagery; analyzed in ArcGIS Pro and R.',
    ],
  },
  {
    role: 'Teaching Assistant / Peer Educator, Introduction to Environmental Science',
    org: 'Fort Lewis College, Durango, CO',
    when: 'Spring 2025',
    points: ['Helped plan, prepare, and run weekly classroom and field-based environmental science labs.'],
  },
  {
    role: 'Contract Field Technician',
    org: 'Rider Resources, Durango, CO',
    when: '2016 – 2017, 2023',
    projects: [
      { label: 'Water samplers', href: '/projects/water-sampler-delay/' },
      { label: 'Climate station', href: '/projects/silverton-climate-station/' },
    ],
    points: [
      'Helped install a high-altitude, radio-telemetered climate monitoring station near Silverton, CO, following the 2015 Gold King Mine spill.',
      'Modified four automated peristaltic water samplers at a mine reclamation site with time-delay relays, so sampling waits for intermittent streams to clear of debris.',
    ],
  },
  {
    role: 'Web Manager; Web Consultant',
    org: 'Worldwatch Institute, Washington, DC',
    when: '2002 – 2018',
    points: [
      'Ran the LAMP servers and CMS publishing environmental research to a global audience; led the move from static HTML to Drupal and WordPress.',
      'Adapted the Institute’s research publications for presentation on the web.',
      'Built custom web applications, including a customized email click-tracking system.',
      'Managed and grew the Institute’s e-commerce.',
      'Managed and delivered the Institute’s e-newsletter and email campaigns to a global subscriber base.',
    ],
  },
  {
    role: 'Independent Web Developer',
    org: 'Washington, DC & Durango, CO',
    when: '2001 – 2002, 2007 – 2024',
    points: ['Built and supported servers and web applications for global environmental, nonprofit, and business clients.'],
  },
  {
    role: 'Race Timing Developer',
    org: 'Animas Timing',
    when: '2004 – 2012',
    points: [
      'Built and operated real-time timing and results systems for whitewater slalom.',
      'Ran the timing and scoring operations for national and international events, including Olympic Trials, Pan American Games, and Junior World Championships.',
    ],
  },
];

// No dates here, on purpose.
export const education = [
  {
    what: 'B.A., Environmental Conservation and Management',
    where: 'Fort Lewis College, Durango, CO · Cum Laude',
  },
  {
    what: 'Geographic Information Systems (GIS) Certificate',
    where: 'Fort Lewis College, Durango, CO',
  },
];

// Backcountry travel, athletics, and service, shown under Education on the About page.
export const activities = [
  {
    what: 'Backcountry travel',
    where: 'NOLS Wind River and Outward Bound Allagash courses (student)',
    detail: 'Multi-day river expeditions, including the Grand Canyon, plus mountaineering, Class V whitewater, and coastal and offshore sailing',
  },
  {
    what: 'U.S. National Team, Whitewater Slalom',
    where: 'C-1: 1995, 1998 – 2000',
    detail: 'World Cup, World Championship, Olympic Trials, and National Championship events',
  },
  {
    what: 'Athlete Representative',
    where: 'USA Canoe/Kayak board',
  },
];

export const coursework = [
  'Remote Sensing',
  'Raster GIS',
  'Vector GIS',
  'GIS Python Programming',
  'Natural Resource Management',
  'Environmental Geography',
  'Environmental Policy',
  'Energy Sovereignty',
  'Weather & Climate',
  'Research Methods & Design',
  'Conservation Biology',
  'Statistics',
];

export const toolbox = [
  {
    area: 'Geospatial & remote sensing',
    items: ['QGIS / PyQGIS', 'ArcGIS Pro / ArcPy', 'ArcGIS Online', 'GDAL', 'PDAL', 'NASA HLS 2.0', 'Landsat & Sentinel-2', 'LiDAR point clouds (QGIS / PDAL, CloudCompare)', 'ISO 19115-2 metadata'],
  },
  {
    area: 'Cloud-native geospatial',
    items: ['Cloud Optimized GeoTIFF', 'STAC', 'GeoParquet', 'Zarr', 'PMTiles', 'TiTiler / Martin'],
  },
  {
    area: 'Data & science',
    items: ['Python', 'xarray / Dask', 'rasterio', 'NetCDF CF-1.8', 'R', 'SQL', 'PostgreSQL / PostGIS', 'Bash'],
  },
  {
    area: 'Web & visualization',
    items: ['MapLibre GL JS', 'Plotly Dash', 'Leaflet', 'FastAPI', 'Astro', 'HTML / CSS / JS', 'Drupal / WordPress'],
  },
  {
    area: 'Infrastructure',
    items: ['Docker', 'nginx', 'Apache', 'Linux', 'NSF Jetstream2', 'Google Cloud Storage', 'Read the Docs / MkDocs'],
  },
  {
    area: 'Field',
    items: ['Water quality sampling', 'YSI multiparameter meters', 'Environmental monitoring', 'Drone survey data', 'ArcGIS Field Maps', 'Survey123', 'RTK GNSS', 'Wilderness navigation'],
  },
];
