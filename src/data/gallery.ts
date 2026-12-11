import type { ImageMetadata } from 'astro';
import bearsEars from '../assets/maps/bears-ears-national-monument.jpg';
import dragonBravo from '../assets/maps/dragon-bravo-fire.jpg';
import mandalay from '../assets/maps/mandalay-earthquake.jpg';
import dirtyDevilRegional from '../assets/maps/dirty-devil-confluence-regional.jpg';
import dirtyDevilGreen from '../assets/maps/dirty-devil-confluence-green.jpg';
import dolores from '../assets/maps/dolores-river-elevation-change.jpg';
import tinker from '../assets/maps/tinker-creek-change.jpg';
import yosemite from '../assets/maps/yosemite-valley-lidar.jpg';
import trudyVance from '../assets/maps/san-juan-trudy-vance.jpg';

// Stand-alone cartography for the map gallery and the home page.
// To add a map: put the image in src/assets/maps/, import it above, and add an entry.
// An entry without `src` is left out of the gallery and the home page.
export type GalleryMap = {
  id: string;
  title: string;
  subtitle?: string;
  story?: string; // plain-language description for non-technical visitors
  context?: string;
  highlights?: string[];
  related?: { label: string; href: string } | { label: string; href: string }[]; // one link or several
  src?: ImageMetadata;
  alt?: string;
  full?: string; // file name in public/maps/full/, linked as "Full resolution" (format, size, and pixels are read from it)
  home?: false; // leave off the home page's Cartography section
  // Optional versions of the same map shown side by side in the gallery, e.g. one map in two color ramps.
  // `src` is still used on the home page and the gallery link card; `variantsNote` sits under the pair.
  variants?: { label: string; src: ImageMetadata; alt: string; full?: string }[];
  variantsNote?: string;
};

export const gallery: GalleryMap[] = [
  {
    id: 'bears-ears-national-monument',
    title: 'Bears Ears National Monument',
    subtitle: 'San Juan County, Utah, 2026',
    story:
      'Bears Ears National Monument has been redrawn three times since it was designated in 2016: cut to 926 km² in 2017, restored to its original 5,982 km² in 2021, and cut again to 490 km² in 2026, 8% of the original. Three panels compare land cover, terrain and land management, and climate across all three boundaries. A statistics table shows what each boundary holds: the 2026 monument keeps 59 of the original 76 land cover types, on slightly higher, cooler, and wetter ground. An elevation profile runs from Lake Powell past the Bears Ears buttes to Abajo Peak.',
    context: 'Fort Lewis College · 2026',
    highlights: ['LANDFIRE land cover', 'USGS 3DEP terrain', 'PRISM 30-year climate normals', 'Zonal statistics', 'Elevation profile'],
    src: bearsEars,
    full: 'bears-ears-national-monument.jpg',
    alt: '36 by 24 inch three-panel map of Bears Ears National Monument in San Juan County, Utah, comparing its 2016 and 2021, 2017, and 2026 boundaries: land cover dominated by pinyon-juniper woodland and desert shrubland; shaded terrain with National Park Service, Forest Service, tribal, and wilderness lands; and mean annual temperature and precipitation, from warm, dry canyons near Lake Powell to the cool, wet Abajo Mountains. Below are a table of area, elevation, slope, land cover, and climate for each boundary, outlines of the three boundaries, and an elevation profile from Lake Powell to Abajo Peak',
  },
  {
    id: 'yosemite-valley-lidar',
    title: 'Yosemite Valley',
    subtitle: 'Yosemite National Park, California, 2026',
    story:
      'A terrain, tree canopy, and river channel map from a 243-million-point airborne LiDAR survey: a 3D view up the valley past El Capitan and Half Dome, a detail map of the valley floor from Yosemite Village to Curry Village, and an exploded stack showing every layer from the raw point cloud to the finished map.',
    context: 'Fort Lewis College · 2026',
    highlights: ['NCALM airborne LiDAR', '1 m terrain model', 'Canopy height', '3D view', 'Processing stack'],
    related: { label: 'Yosemite Valley LiDAR Map', href: '/projects/yosemite-valley-lidar/' },
    src: yosemite,
    full: 'yosemite-valley-lidar.jpg',
    alt: '11 by 17 inch map of Yosemite Valley from a 243-million-point LiDAR survey, with a 3D view up the valley, a detail map from Yosemite Village to Curry Village, an overview map, and an exploded stack of the processing layers',
  },
  {
    id: 'san-juan-trudy-vance',
    title: 'Tropical Cyclones Trudy and Vance',
    subtitle: 'San Juan River watershed, Four Corners, October–November 2026',
    story:
      'Two Pacific storms crossed the San Juan River watershed twelve days apart. Trudy (October 21–26) dropped over 3.5 million acre-feet of water on the watershed, and Vance (November 1–3) added 2.3 million more, most of it on November 2 on ground still saturated from Trudy. Four panels show the terrain, each storm’s total, and the day and place each storm hit hardest, with how much of each storm Navajo Reservoir stored and how much flowed past the Mexican Hat stream gage toward Lake Powell.',
    context: 'Fort Lewis College · 2026',
    highlights: ['PRISM 800 m daily precipitation', 'Storm totals in acre-feet', 'Day of heaviest precipitation', 'Reservoir storage & streamflow'],
    related: { label: 'PRISM Storm Analysis', href: '/projects/prism-storm-analysis/' },
    src: trudyVance,
    full: 'san-juan-trudy-vance.jpg',
    alt: 'Four-panel map of precipitation in the San Juan River watershed from Tropical Cyclones Trudy and Vance in October and November 2026: a shaded-relief overview with towns, rivers, and highways; total precipitation for each storm, heaviest along the San Juan Mountains near Pagosa Springs and Silverton; and a panel showing which day brought the most precipitation where, October 22, October 23, October 25, or November 2, with a locator map, legend, and summary text',
  },
  {
    id: 'dragon-bravo-fire',
    title: 'Dragon Bravo Fire',
    subtitle: 'Grand Canyon National Park & Kaibab National Forest, 2025',
    story:
      'A one-page story of the fire that burned 121,707 acres on the Grand Canyon’s North Rim: where it spread, how severely it burned, the landmarks it destroyed, and the debris flow that tore through Bright Angel Creek a year later.',
    context: 'Fort Lewis College · 2026',
    highlights: ['Sentinel-2 & Landsat imagery', 'Burn severity (dNBR)', 'Stacked terrain'],
    related: [
      { label: 'Wildfire Analysis Toolkit', href: '/projects/qgis-wildfire-analysis-toolkit/' },
      { label: 'QGIS Stacked Terrain Builder', href: '/projects/qgis-stacked-terrain-builder/' },
    ],
    src: dragonBravo,
    full: 'dragon-bravo-fire.jpg',
    alt: 'Map of the 2025 Dragon Bravo Fire showing burn severity across Grand Canyon National Park and the Bright Angel Creek watershed, with photos, a severity chart, and before-and-after satellite images',
  },
  {
    id: 'dirty-devil-confluence',
    title: 'Confluence of the Colorado and Dirty Devil Rivers',
    subtitle: 'Southeast Utah, 2026',
    story:
      'As Lake Powell drops toward its minimum power pool, the Colorado and Dirty Devil Rivers are cutting back down through decades of sediment the reservoir left behind, nicknamed the “Dominy Formation.” A shaded-relief elevation map of erosion and deposition in action, with elevation profiles across the Dirty Devil, the Colorado, and the head of Lake Powell showing the channels the rivers have cut.',
    context: 'Fort Lewis College · 2026',
    highlights: ['USGS 3DEP 1/3 arc-second elevation', 'Shaded relief', 'Elevation profiles'],
    src: dirtyDevilRegional,
    full: 'dirty-devil-confluence-regional.jpg',
    alt: 'Shaded-relief elevation map of the confluence of the Colorado and Dirty Devil Rivers at the head of Lake Powell, southeast Utah, in pale tan to rust-red earth tones, with elevation profiles across the Dirty Devil River, the Colorado River, and Lake Powell',
    variants: [
      {
        label: 'Earth-tone color ramp',
        src: dirtyDevilRegional,
        full: 'dirty-devil-confluence-regional.jpg',
        alt: 'Shaded-relief elevation map of the confluence of the Colorado and Dirty Devil Rivers in earth tones, pale tan in the low river channels and exposed sediment rising to rust-red on the mesas, with three elevation profiles across the Dirty Devil River, the Colorado River, and Lake Powell',
      },
      {
        label: 'Green-to-gold color ramp',
        src: dirtyDevilGreen,
        full: 'dirty-devil-confluence-green.jpg',
        alt: 'The same shaded-relief map in a green-to-gold color ramp, gray in the low river channels and exposed sediment, green on the benches, and gold on the highest ground, with the same three elevation profiles',
      },
    ],
    variantsNote:
      'The two maps are identical except for the color ramp. Both show the same elevations, but they read differently: the earth tones echo the bare red rock of the Colorado Plateau, while the green ramp, a common convention for elevation, can suggest vegetation that isn’t there. A color ramp is a design choice, and it shapes what viewers think they are seeing.',
  },
  {
    id: 'dolores-river-elevation-change',
    title: 'Dolores River Above Slick Rock',
    subtitle: 'Southwest Colorado, 2026',
    story:
      'In spring 2023, a large flood release from McPhee Dam reshaped the Dolores River. Drone surveys flown before and after show where the flood scoured the channel and where it laid down new sediment, in 3D over the post-flood drone imagery. Only change larger than the surveys’ measurement uncertainty is shown.',
    context: 'Fort Lewis College · 2026',
    highlights: ['Drone surveys (DSMs)', 'DSM of difference', '3D view'],
    related: { label: 'Dolores River change detection', href: '/projects/dolores-river-change-detection/' },
    src: dolores,
    full: 'dolores-river-elevation-change.jpg',
    home: false, // the Dolores project is a web map; the home page shows it in Select projects
    alt: 'Oblique 3D map of a bend of the Dolores River above Slick Rock, Colorado, showing elevation change between April 2023 and February 2024 drone surveys: erosion in red and orange through the middle of a gravel bar, deposition in blue and purple along its edges, with Highway 141 above the river',
  },
  {
    id: 'tinker-creek-change',
    title: 'Tinker Creek',
    subtitle: 'Oregon, surveys of June and August 2011',
    story:
      'A small Oregon creek surveyed twice, six weeks apart, by the Columbia Habitat Monitoring Program. Comparing the two surveys shows where the channel moved and where the bed rose or fell: 26.6 m³ of erosion and 9.8 m³ of deposition, counting only change larger than the surveys’ ±0.16 m level of detection.',
    context: 'Fort Lewis College · 2026',
    highlights: ['CHaMP total station surveys', 'DEM of difference', 'Erosion & deposition volumes'],
    related: { label: 'Dolores River change detection', href: '/projects/dolores-river-change-detection/' },
    src: tinker,
    full: 'tinker-creek-change.png',
    home: false, // gallery only; it sits beside the Dolores map as a second change-detection study
    alt: 'Map of geomorphic change along Tinker Creek, Oregon, between June 20 and August 2, 2011: a long, narrow area of analysis with the creek centerline before and after, small patches of erosion in red and deposition in blue, and a legend splitting erosion (26.6 m³, 73% of detected change) from deposition (9.8 m³, 27%)',
  },
  {
    id: 'mandalay-earthquake',
    title: 'Mandalay, Myanmar Earthquake',
    subtitle: 'Magnitude 7.7–7.9, March 28, 2025',
    story:
      'The strongest earthquake recorded in Myanmar since 1912, mapped for a general audience: how hard the ground shook, which cities felt it, how many buildings were damaged in Mandalay and Nay Pyi Taw, and where landslides and liquefaction were most likely.',
    context: 'Fort Lewis College · 2025',
    highlights: ['Shaking intensity (MMI)', 'Building damage', 'Landslide & liquefaction risk', 'Population data'],
    src: mandalay,
    full: 'mandalay-earthquake.jpg',
    alt: 'Map of the March 2025 Mandalay, Myanmar earthquake showing shaking intensity, affected cities, building damage insets, and landslide and liquefaction likelihood',
  },
];

export const featuredMaps = gallery.filter((m) => m.src);
export const homeMaps = featuredMaps.filter((m) => m.home !== false);
