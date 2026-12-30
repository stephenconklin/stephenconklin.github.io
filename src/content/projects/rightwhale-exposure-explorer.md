---
title: North Atlantic Right Whale Exposure Explorer
tagline: An interactive dashboard and scripted GIS pipeline that map where North Atlantic right whales overlap ship traffic, fishing gear, and offshore wind leases, month by month, along the U.S. East Coast and into Canadian waters.
group: independent
order: 1
featured: true
status: public
repo: https://github.com/stephenconklin/North_Atlantic_Right_Whale_Exposure_Explorer
links:
  - label: Live dashboard
    url: https://rightwhale.conklingeospatial.com/
  - label: How the data is made
    url: https://rightwhale.conklingeospatial.com/pipeline
context: Independent analysis · 2026
role: Research design, data pipeline, analysis, cartography, database, dashboard, and deployment
credit: "Built on public data from the Duke University Marine Geospatial Ecology Lab (right whale density model, Roberts et al. 2024), NOAA Fisheries, Fisheries and Oceans Canada, MarineCadastre.gov, the Copernicus Marine Service, OBIS-SEAMAP, iNaturalist, BOEM, and GEBCO. An independent analysis, not an official NOAA or DFO product."
skills: [dashboards, web-mapping, pipelines, cloud-native, cartography, devops, docs]
stack: [Python, PyQGIS, GDAL, PostGIS, FastAPI, MapLibre GL JS, Chart.js, Martin, TiTiler, Caddy, Docker Compose, Oracle Cloud, Cloud Optimized GeoTIFF, STAC, GeoParquet, PMTiles]
icon: ../../assets/projects/rightwhale-exposure-explorer/icon.png
iconAlt: "North Atlantic Right Whale Exposure Explorer whale logo"
cover: ../../assets/projects/rightwhale-exposure-explorer/app-map.jpg
coverFocus: left top
thumb: ../../assets/projects/rightwhale-exposure-explorer/thumb.jpg
coverAlt: "The North Atlantic Right Whale Exposure Explorer showing modeled April right whale density on a 5 km grid from New York to the Bay of Fundy, with survey sightings colored by month, critical habitat, speed zones, shipping lanes, and wind leases"
coverCaption: "The map tab in April: modeled right whale density on the 5 km grid, with survey sightings colored by month and the zones that manage ship speed, shipping lanes, and wind leases."
figureSets:
  - title: "Analyze any area"
    placement: top
    numbered: true
    intro: "Pick one of 98 ready-made areas or draw a rectangle or polygon anywhere in the study region. The dashboard analyzes it on the spot and writes up what it finds."
    figures:
      - title: "Pick or draw an area"
        caption: "A drawn box over Nantucket Shoals, with the 5 km cells the analysis counts shaded by how much of each falls inside."
        src: ../../assets/projects/rightwhale-exposure-explorer/area-drawn.jpg
        alt: "The dashboard with a rectangle drawn over Nantucket Shoals, the 5 km cells inside it shaded, and the results panel summarizing expected whales, relative risk, vessel speeds, fishing gear, sightings, and bottom temperature for the drawn area"
        link: { href: "https://rightwhale.conklingeospatial.com/?g=W1tbLTcwLjMsNDAuM10sWy02OS4zLDQwLjNdLFstNjkuMyw0MS40XSxbLTcwLjMsNDEuNF0sWy03MC4zLDQwLjNdXV0&tab=area", label: "Open this area on the dashboard" }
      - title: "Read the summary"
        caption: "Plain-language findings for the area, each with its caveat: expected whales, relative risk, speed zones, vessel speeds, fishing gear, sightings, and temperature."
        src: ../../assets/projects/rightwhale-exposure-explorer/app-area.jpg
        alt: "The Results tab for the Cape Cod Bay Seasonal Management Area: a written summary of expected whales, relative risk, vessel speeds, fishing gear, sightings, and bottom temperature, beside a map of the area"
        link: { href: "https://rightwhale.conklingeospatial.com/?area=sma:cape-cod-bay&tab=area", label: "Open Cape Cod Bay on the dashboard" }
      - title: "Print the report"
        caption: "A printable report, saved as a PDF from the browser, with a map of the area, the summary, and key numbers."
        src: ../../assets/projects/rightwhale-exposure-explorer/report-cover.jpg
        alt: "The first page of the area report for the Cape Cod Bay Seasonal Management Area: the title, the area's size and data version, and a map of the area outlined in blue"
        link: { href: "https://rightwhale.conklingeospatial.com/report?area=sma:cape-cod-bay", label: "Open the Cape Cod Bay report" }
      - title: "Charts, tables, and data"
        caption: "Month-by-month charts and tables for every measure, sources and licenses, and a data download with the tables and every raster behind the result, clipped to the area."
        src: ../../assets/projects/rightwhale-exposure-explorer/report-charts.jpg
        alt: "A page of the area report with charts of expected whales by month, including the uncertainty range and the earlier model era, and expected whales inside critical habitat, speed zones, and wind lease areas"
        link: { href: "https://rightwhale.conklingeospatial.com/report?area=sma:cape-cod-bay", label: "Open the Cape Cod Bay report" }
  - title: "Maps from the analysis"
    intro: "Figures built from one QGIS layout template, from the same pipeline outputs the dashboard serves."
    figures:
      - title: "Protected and important habitat"
        caption: "U.S. and Canadian critical habitat compared with Canada's 2025 science-based important habitat, with 2010–2026 sightings by month."
        src: ../../assets/projects/rightwhale-exposure-explorer/fig1-range-habitat.jpg
        alt: "Map of the U.S. and Canadian Atlantic coast showing right whale critical habitat in both countries, Canada's 2025 important and potential feeding habitat, and sightings colored by month, with a monthly sightings chart and habitat areas"
      - title: "Warming water and a shifting summer distribution"
        caption: "Sea-floor temperature change from 2003–2010 to 2010–2020, beside the change in modeled June–August whale density from 2003–2009 to 2010–2019."
        src: ../../assets/projects/rightwhale-exposure-explorer/fig2-temperature-density.jpg
        alt: "Two maps: bottom-water temperature change across the Gulf of Maine, Scotian Shelf, and Gulf of St. Lawrence, mostly warming in red, and the change in modeled summer right whale density, with gains and losses near the Gulf of Maine"
      - title: "Speed limits compared with strike risk"
        caption: "Speed-weighted strike risk that falls outside an active U.S. Seasonal Management Area, and Canada's 2026 Gulf of St. Lawrence zones with sightings by month."
        src: ../../assets/projects/rightwhale-exposure-explorer/fig5-speed-zones-risk.jpg
        alt: "Two maps: U.S. East Coast relative strike risk outside active Seasonal Management Areas, heaviest south of Nantucket, with each zone's active dates, and the Gulf of St. Lawrence with Canada's 2026 speed zones and sightings by month, with a results table"
maps:
  - title: "Protected and important right whale habitat, U.S. and Canada"
    caption: "Critical habitat in both countries compared with Canada's 2025 science-based important habitat, with 2010–2026 sightings by month."
    src: ../../assets/projects/rightwhale-exposure-explorer/fig1-range-habitat.jpg
    alt: "Map of the U.S. and Canadian Atlantic coast showing right whale critical habitat in both countries, Canada's 2025 important and potential feeding habitat, and sightings colored by month, with a monthly sightings chart and habitat areas"
  - title: "Bottom-water warming and the shift in summer distribution"
    caption: "Sea-floor temperature change from 2003–2010 to 2010–2020, beside the change in modeled June–August whale density."
    src: ../../assets/projects/rightwhale-exposure-explorer/fig2-temperature-density.jpg
    alt: "Two maps: bottom-water temperature change across the Gulf of Maine, Scotian Shelf, and Gulf of St. Lawrence, mostly warming in red, and the change in modeled summer right whale density, with gains and losses near the Gulf of Maine"
  - title: "Vessel speed limits compared with strike risk"
    caption: "U.S. strike risk outside an active Seasonal Management Area, and Canada's 2026 Gulf of St. Lawrence speed zones with sightings by month."
    src: ../../assets/projects/rightwhale-exposure-explorer/fig5-speed-zones-risk.jpg
    alt: "Two maps: U.S. East Coast relative strike risk outside active Seasonal Management Areas, heaviest south of Nantucket, with each zone's active dates, and the Gulf of St. Lawrence with Canada's 2026 speed zones and sightings by month, with a results table"
---

<div class="part-overview">

About 382 North Atlantic right whales were alive in 2025. Ship strikes and entanglement in fishing gear are the main threats to the species, and both depend on where whales and human activity overlap, and when. The **North Atlantic Right Whale Exposure Explorer** maps that overlap month by month on a 5 km grid along the U.S. East Coast and into Canadian waters, and lets anyone ask the same questions of any area they pick or draw.

The project includes a scripted QGIS and GDAL pipeline that prepares the public source data, a PostGIS database, the exposure analysis, figures for print, and an interactive dashboard hosted on a cloud server. The risk layers are **relative indices** (expected whales × exposure) for comparing places and months, not strike probabilities. It is an independent analysis, not an official NOAA or DFO product.

## How it fits together

1. **Public data.** Monthly right whale density from the Duke University density model (Roberts et al. 2024), 2025 vessel traffic and speeds from U.S. and Canadian AIS, NOAA fishing footprints, BOEM wind leases, ocean bottom temperature from the GLORYS12 reanalysis, survey sightings from OBIS-SEAMAP, community sightings from iNaturalist, and NOAA and Canadian management zones. Raw downloads are kept exactly as received.
2. **A scripted pipeline.** More than 40 Python steps, run with QGIS's own Python, clip, reproject, and combine every source onto the density model's 5 km grid. Every data version lives in one configuration file, and a verification mode reruns any step into a separate folder and compares the result with the published outputs.
3. **A database and open files.** The pipeline loads PostGIS and writes Cloud Optimized GeoTIFFs, a STAC catalog of every raster, GeoParquet bulk tables, and a PMTiles archive of the map's static layers. Everything can be downloaded, and each file carries its license and credits.
4. **The dashboard.** A MapLibre web app over a FastAPI service, with vector tiles from Martin and raster tiles from TiTiler behind Caddy, all in one Docker Compose stack on an Oracle Cloud server.

## What you can do with it

- Play the months on 56 grid layers: whale density and its uncertainty, relative strike risk with and without vessel speed, vessel traffic, a cumulative index of ships, fishing gear, and wind leases, bottom temperature trends, and a species distribution model.
- Click any 5 km cell for its values across all twelve months.
- **Analyze any area:** pick one of 98 ready-made areas, such as a speed zone, critical habitat, a wind lease, or a shipping approach, or draw your own, and get a written summary, a printable report, and a data download clipped to the area.
- Change the weights of the cumulative index and see how an area's seasonal pattern responds.

For example, the Cape Cod Bay speed zone holds about 15% of all modeled right whales in April, its peak month, and the speed-weighted analysis finds that 27% of the year's U.S. strike risk falls inside a speed zone while it is active.

</div>

<div class="part-details">

## Analyzing an area

The area tools are the heart of the dashboard. They turn the grid into answers about one place, such as a proposed speed zone, a wind lease, a shipping approach, or a box drawn around a feeding ground. For any area, the analysis reports:

- Expected whales by month, with an uncertainty range and the earlier model era for comparison.
- Relative strike risk with annual, monthly, and speed-weighted traffic, and how much of it falls inside a speed zone while the zone is active.
- How fast large vessels travel inside and outside active speed zones, from 2025 AIS tracks.
- Fixed fishing gear, the cumulative index, and overlap with critical habitat, speed zones, shipping lanes, and wind leases.
- Sighting records by year and source, and bottom and surface temperature for each water year from 2004 to 2026.

Each result comes with a short written summary, a printable report, and a ZIP download with the tables, a README, the licenses, and every raster behind the result clipped to the area as a Cloud Optimized GeoTIFF. A link to any drawn shape reopens the same analysis, so a result can be shared. "Show cells used" puts the counted 5 km cells on the map, shaded by how much of each one falls inside the area.

## A tour of the dashboard

![A cell popup on the map: a chart of one 5 km cell's modeled whale density by month for 2010–2019 and 2003–2009, with a button to analyze the cell](../../assets/projects/rightwhale-exposure-explorer/app-cell.jpg)

*Cell popup: one 5 km cell's values across the year, for both model eras.*

![The map tab showing the 2004–2026 bottom temperature trend in degrees per decade, strongest warming in the Gulf of Maine and Gulf of St. Lawrence, with cells that are not statistically significant faded](../../assets/projects/rightwhale-exposure-explorer/app-temperature.jpg)

*Bottom temperature trend, 2004–2026: cells where the trend is not statistically significant are faded.*

![The Charts tab: monthly share of relative strike risk inside active U.S. Seasonal Management Areas, and vessel speed compliance in the Great South Channel zone from 2008 to 2026](../../assets/projects/rightwhale-exposure-explorer/app-charts.jpg)

*Charts: how much risk falls inside active speed zones each month, and how speed compliance has changed since 2008.*

![The Scenario tab: sliders for the vessel traffic, fixed fishing gear, and wind lease weights, and a monthly bar chart comparing the default weights with the chosen ones](../../assets/projects/rightwhale-exposure-explorer/app-scenario.jpg)

*Scenario: change the cumulative index weights and compare the result with the defaults.*

## Checks and open data

Two test suites check the area analysis engine against independent GDAL and SQL calculations and test the web service's routes, limits, and downloads. A QA log records each problem found and how it was fixed, and the main risk layer has an ISO 19115-2 metadata record that validates against NOAA's schema. A [data lifecycle page](https://rightwhale.conklingeospatial.com/pipeline) on the dashboard traces each layer from download to map, and the data catalog lists every source with its license and required credit.

![The dashboard's data lifecycle page, "From download to the map," with the five stages acquire, prepare, analyze, publish, and operate](../../assets/projects/rightwhale-exposure-explorer/data-lifecycle.jpg)

## Limits

The density model covers U.S. waters and part of Canada's, and its latest era ends in 2019. Sightings show where surveys looked as well as where whales were. Some layers were digitized by hand from published reports and are marked *unofficial* on the map. The dashboard's About tab lists every caveat.

</div>
