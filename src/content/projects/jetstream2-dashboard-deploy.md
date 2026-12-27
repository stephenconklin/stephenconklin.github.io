---
title: Jetstream2 Dashboard Deploy
tagline: A desktop app and scripts that put R Shiny, Plotly Dash, Python Shiny, and Streamlit research dashboards on the web with NSF Jetstream2, without needing Docker experience.
group: umces
order: 2
featured: true
status: public
repo: https://github.com/stephenconklin/Jetstream2_Dashboard_Deploy
links:
  - label: User guide
    url: https://jetstream2-dashboard-deploy.readthedocs.io/
  - label: Video tutorial
    url: https://youtu.be/TPknG3Bp8kc
context: NSF Jetstream2 research cloud (ACCESS), 2026
role: Design and development
credit: Done in collaboration with G. Burch Fisher, Ph.D., Associate Research Scientist, CGC-SCIPE program, UMCES.
skills: [devops, dashboards, docs]
stack: [Bash, Docker, nginx, Let's Encrypt, Python/Tkinter, R Shiny, Plotly Dash, Python Shiny, Streamlit, MkDocs]
cover: ../../assets/projects/jetstream2-dashboard-deploy/step-4-manage.png
coverFocus: left top
coverAlt: The Manage tab for a live dashboard named water-quality, with its link at the top, the headline Everything is working, buttons to restart, stop, and save a report, and the app's log open
coverCaption: "Step 4, Manage: an example dashboard that is live, with its link, controls, and log. While this tab is open, it checks every 30 seconds that the dashboard is responding."
---

Researchers build dashboards that work on their laptops. Getting one online, permanently, means dealing with containers, reverse proxies, WSGI servers, TLS, and a Linux server to keep alive. This project handles that work on [Jetstream2](https://jetstream-cloud.org/), the NSF-funded research cloud that's free to U.S. researchers through ACCESS.

A researcher creates a server from the ready-made `Dashboard-Deploy` image, opens its desktop in a browser, and finds the app already installed. The app has four steps: Your app, Your data, Publish, and Manage.

<figure class="embed wide">
  <iframe src="https://www.youtube-nocookie.com/embed/TPknG3Bp8kc" title="Video tutorial: Put Your Dashboard on the Web with Jetstream2 (R Shiny, Dash, Streamlit) – No Terminal Needed" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <figcaption>The whole process in about six minutes, narrated, with English captions. <a href="https://youtu.be/TPknG3Bp8kc">Watch on YouTube</a></figcaption>
</figure>

## What it does

![The Your app tab, with an R Shiny dashboard recognized in the folder stream-stations, main file water_quality.R, and a note that nothing in the folder is changed](../../assets/projects/jetstream2-dashboard-deploy/step-1-your-app.png)

*Step 1, Your app: it reads the code, reports the framework, and finds the main file, even when it isn't called app.R.*

- **Detects the framework from the code itself.** It reads imports rather than guessing from filenames.
- **Flags laptop-only habits** before publishing: hard-coded local paths, `setwd()`, and filename case mismatches, with file and line numbers.
- **Handles dependencies.** It uses the R or Python version the project records, generates a missing `renv.lock`, and switches to a GDAL-ready base image for geospatial R projects.
- **Keeps big data separate.** Large datasets mount from a storage volume, so updating them takes only a restart.
- **Serves it over HTTPS.** One button adds a free, automatically renewed certificate to the nginx server, for the name Jetstream2 already gives it or one of the researcher's own. An optional shared password needs no change to the dashboard's code.
- **Stays up.** If a new version doesn't start, the previous one is put back. Dashboards restart on a crash, and a watchdog catches apps that are alive but no longer answering.
- **Needs no terminal.** The app shows what's live, what's left to do, and why a publish failed. An AI assistant that can run commands can also [do the preparing and publishing](https://jetstream2-dashboard-deploy.readthedocs.io/en/latest/part3-deploy/with-an-ai-assistant/); only Claude Code has been tested.

![The Publish tab: a summary of an R Shiny dashboard that uses R 4.4.1 and has 112 KB of data files, a note that anyone with the link can open it, and the Publish my dashboard button](../../assets/projects/jetstream2-dashboard-deploy/step-3-publish.png)

*Step 3, Publish: a summary of what will be published and who will be able to open it. The live version stays up while a new one builds.*

## The result

![A published dashboard titled River water quality: a line chart of dissolved oxygen at three stations, Upper river, Mid river, and Lower estuary, from January 2024 through December 2025, with menus for the measure and the stations](../../assets/projects/jetstream2-dashboard-deploy/published-dashboard.png)

*An example Plotly Dash dashboard after publishing. The data is made up for the demo.*

Jetstream2 Dashboard Deploy is also the deployment path behind the [BioSCape Phenology Explorer](/projects/bioscape-phenology-explorer/). The code is open source under the MIT license, and [version 1.7.1](https://github.com/stephenconklin/Jetstream2_Dashboard_Deploy/releases/tag/v1.7.1) was released in December 2026.
