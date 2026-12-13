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
  summary:
    'I’m a geospatial analyst, cartographer, and developer who turns satellite, drone, and field data into analysis-ready datasets, maps, and web apps. I’m a Research Collaborator with G. Burch Fisher, Ph.D., an Associate Research Scientist with the National Science Foundation–funded GCE-SCIPE program at the University of Maryland Center for Environmental Science. With Dr. Fisher, I build remote sensing workflows and research tools for satellite imagery, most recently for BioSCape, a NASA-funded biodiversity project in South Africa. After 20+ years building web and data systems, I now bring that engineering background to environmental work. I thrive on technical challenges, both at the keyboard and in the field, and I’m driven by projects that advance conservation and scientific discovery.',
};

export const experience = [
  {
    role: 'Independent Research, North Atlantic Right Whale Exposure Explorer',
    org: 'Conklin Geospatial, Durango, CO',
    when: '2026',
    projects: [
      { label: 'More about this project', href: '/projects/rightwhale-exposure-explorer/' },
      { label: 'Live dashboard', href: 'https://rightwhale.conklingeospatial.com/' },
    ],
    points: [
      'Designed and built a scripted QGIS and GDAL pipeline of more than 40 steps that puts right whale density, U.S. and Canadian vessel traffic, fishing gear, offshore wind leases, and ocean temperature on one 5 km grid, with a verification mode that reruns any step and compares it with the published outputs.',
      'Loaded the results into PostGIS and published them as Cloud Optimized GeoTIFFs, a STAC catalog, GeoParquet tables, and PMTiles, each with its license and credits.',
      'Built and deployed a live MapLibre and FastAPI dashboard, served with Martin, TiTiler, and Caddy in Docker Compose on Oracle Cloud: 56 monthly grid layers, plus summaries, printable reports, and data downloads for 98 ready-made areas or any area a user draws.',
    ],
  },
  {
    role: 'Research Collaborator',
    org: 'With G. Burch Fisher, Ph.D., Associate Research Scientist, National Science Foundation–funded GCE-SCIPE program, University of Maryland Center for Environmental Science (UMCES)',
    when: '2026 – present',
    points: [
      'Engineered an 11-step Bash/Python pipeline for NASA Harmonized Landsat/Sentinel-2 (HLS 2.0) data, enabling reproducible time-series vegetation index analysis.',
      'Delivered NetCDF datacubes of time-series phenology for BioSCape, a NASA-funded US–South Africa biodiversity project in the Greater Cape Floristic Region; the datacubes were used as model inputs for the project.',
      'Built and delivered the BioSCape Phenology Explorer, an interactive dashboard that lets scientists visually explore and navigate the project’s regions and phenology metrics, deployed on the NSF Jetstream2 research cloud.',
      'Built a per-pixel phenology pipeline producing CF-1.8 NetCDF and GeoParquet datacubes, metric maps, and interactive visualizations.',
      'Mapping mountain laurel and rhododendron across Pennsylvania with leaf-off phenology, for ecologists and ornithologists mapping habitat; TorchGeo and GeoAI models are planned as a next step.',
    ],
  },
  {
    role: 'Co-Investigator, Alpine Lake Water Quality',
    org: 'Fort Lewis College, Undergraduate Research',
    when: 'Fall 2025',
    projects: [{ label: 'More about this project', href: '/projects/alpine-lakes-water-quality/' }],
    points: [
      'Sampled fecal indicator bacteria and water chemistry at alpine lakes in Colorado’s San Juan Mountains; analyzed in ArcGIS Pro and R.',
      'Derived trail-use intensity metrics from AllTrails and Strava heatmap imagery using color thresholding and pixel counts normalized by trail length.',
    ],
  },
  {
    role: 'Contract Field Technician',
    org: 'Rider Resources, Durango, CO',
    when: '2016, 2023',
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

export const education = [
  {
    what: 'B.A., Environmental Conservation and Management',
    where: 'Fort Lewis College, Durango, CO',
    when: '2026',
    roles: [
      {
        role: 'Teaching Assistant / Peer Educator',
        course: 'ENV 110: Introduction to Environmental Science',
        when: 'Spring 2025',
      },
    ],
  },
  {
    what: 'Geographic Information Systems (GIS) Certificate',
    where: 'Fort Lewis College, Durango, CO',
    when: '2026',
    roles: [
      {
        role: 'Teaching Assistant',
        course: 'GEOG 315: GIS Programming and Web Mapping',
        when: 'Fall 2026',
      },
    ],
  },
];

// Athletics, service, and other activities, shown under Education on the About page.
export const activities = [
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
    items: ['QGIS / PyQGIS', 'ArcGIS Pro / ArcPy', 'GDAL', 'PDAL', 'NASA HLS 2.0', 'Landsat & Sentinel-2', 'LiDAR point clouds (QGIS / PDAL, CloudCompare)'],
  },
  {
    area: 'Data & science',
    items: ['Python', 'xarray / Dask', 'rasterio', 'NetCDF CF-1.8', 'Zarr', 'GeoParquet', 'R', 'SQL', 'Bash'],
  },
  {
    area: 'Web & visualization',
    items: ['MapLibre GL JS', 'Plotly Dash', 'Leaflet', 'Astro', 'HTML / CSS / JS', 'Drupal / WordPress'],
  },
  {
    area: 'Infrastructure',
    items: ['Docker', 'nginx', 'Apache', 'Linux', 'NSF Jetstream2', 'Google Cloud Storage', 'Read the Docs / MkDocs'],
  },
  {
    area: 'Field',
    items: ['Water quality sampling', 'Environmental monitoring', 'Drone survey data', 'Wilderness navigation'],
  },
];
