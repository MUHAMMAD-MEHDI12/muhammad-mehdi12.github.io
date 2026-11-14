// =====================================================================
//  ALL SITE CONTENT LIVES IN THIS FILE. Edit it to update the website.
//
//  Placeholders: anything that starts with "[PLACEHOLDER" is shown on the
//  site with an amber "placeholder" badge so you cannot miss it. Replace
//  the text (or delete the item) and the badge disappears. Items with
//  `placeholder: true` are flagged the same way. Search this file for
//  "PLACEHOLDER" to find everything you still need to fill in.
// =====================================================================

export const site = {
  url: 'https://muhammad-mehdi12.github.io',
  title: 'Muhammad Mehdi — Satellite hydrology, remote sensing & GeoAI',
  description:
    'Muhammad Mehdi, BS Geography student at the University of the Punjab, Lahore, and research intern at the GeoScape Analytics Lab. Satellite hydrology, GRACE/GRACE-FO, remote sensing and GeoAI for Earth observation in the Upper Indus Basin.',
}

export const profile = {
  name: 'Muhammad Mehdi',
  title: 'Geospatial researcher in satellite hydrology, remote sensing and GeoAI for Earth observation',
  position: 'BS Geography student & Undergraduate Research Intern',
  department: 'Institute of Geography',
  university: 'University of the Punjab',
  lab: 'GeoScape Analytics Lab (GSAL)',
  labUrl: 'https://geoscapeanalyticslab.github.io/',
  location: 'Lahore, Pakistan',
  intro:
    'I am a BS Geography student at the University of the Punjab, Lahore, and an undergraduate research intern at the GeoScape Analytics Lab. My work combines satellite gravimetry (GRACE/GRACE-FO), remote sensing and GeoAI for Earth observation to understand water, snow and glaciers in the Hindu Kush–Karakoram–Himalaya.',
  seeking:
    'I am looking for a fully funded Master’s position starting in Fall 2027 in satellite hydrology, glacier and snow change, or GeoAI for Earth observation.',
  email: 'geomehdi12@gmail.com',
  cv: '/Muhammad_Mehdi_CV.pdf',
  photo: '/photo.png',
  banner: '/bg-karakoram.jpg',
  bannerCredit: 'Passu Cones above the Hunza River, Gilgit-Baltistan, Upper Indus Basin.',
}

// Links shown as icons in the hero and the contact section.
// Set `url` to '' to hide a link. Placeholders are flagged on the page.
export const links = [
  { id: 'email', label: 'Email', url: 'mailto:geomehdi12@gmail.com', text: 'geomehdi12@gmail.com' },
  { id: 'scholar', label: 'Google Scholar', url: '[PLACEHOLDER: paste your Google Scholar profile URL, e.g. https://scholar.google.com/citations?user=XXXX]' },
  { id: 'orcid', label: 'ORCID', url: '[PLACEHOLDER: paste your ORCID URL, e.g. https://orcid.org/0000-0000-0000-0000]' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/muhammad-mehdi-2726872a7' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/MUHAMMAD-MEHDI12' },
  { id: 'huggingface', label: 'Hugging Face', url: 'https://huggingface.co/GEOMEHDI12' },
  { id: 'cv', label: 'CV (PDF)', url: '/Muhammad_Mehdi_CV.pdf' },
]

export const researchInterests = [
  {
    title: 'Satellite gravimetry and terrestrial water storage',
    text: 'GRACE/GRACE-FO mascon solutions (JPL, CSR, GSFC) and what they reveal about water storage change in mountain basins.',
  },
  {
    title: 'Water balance of glacier- and snow-fed basins',
    text: 'Closing the water budget of the Upper Indus and other High Mountain Asia basins; glacier and snow mass change.',
  },
  {
    title: 'Evaluating global hydroclimate datasets',
    text: 'Benchmarking precipitation, evapotranspiration and runoff products (ERA5-Land, IMERG, MSWEP, CHIRPS, GLEAM, GLDAS, TerraClimate, PML-V2) where ground data are scarce.',
  },
  {
    title: 'GeoAI for Earth observation',
    text: 'Deep learning (CNNs) and multi-source remote sensing for environmental and climate-change monitoring.',
  },
]

export const thesis = {
  title:
    'Testing Global Hydroclimate Products Against Satellite Gravimetry: A Water-Balance Benchmark for the Glacier-Fed Upper Indus Basin',
  role: 'BS thesis, supervised by Assist. Prof. Dr. Adeel Ahmad',
  status: 'In progress, manuscript in preparation',
  paragraphs: [
    'Rivers from the Upper Indus feed Tarbela Dam and much of Pakistan’s water supply, yet there are very few rain gauges in its high mountains. Global datasets fill this gap, but they disagree with each other. My thesis tests them against an independent measurement: the change in water storage seen by the GRACE and GRACE-FO satellites.',
    'Using the basin water balance (change in storage = precipitation − evapotranspiration − runoff), I compare precipitation from ERA5-Land, IMERG, MSWEP and CHIRPS, and evapotranspiration from GLEAM, ERA5-Land, GLDAS, TerraClimate and PML-V2, for the 172,700 km² basin above Tarbela from 2002 to 2025. The analysis accounts for datasets that share the same inputs, water held in Tarbela reservoir, and glacier areas from RGI 7.0.',
    'So far I have delineated the basin from HydroBASINS and cross-checked it with MERIT Hydro, removed the closed Pangong Tso basin, and quality-checked every monthly dataset. That check uncovered and corrected a documented error in ERA5-Land data for September 2022 to February 2024. The analysis in Python is now under way.',
  ],
}

// Newest first. `date` is shown as written.
export const news = [
  { date: 'Oct 2026', text: 'Systematic review on data-driven GRACE/GRACE-FO downscaling submitted to a Springer Nature journal.' },
  { date: 'Sep 2026', text: 'Completed “Introduction to GeoAI” (YouthMappers Academy).' },
  { date: 'Aug 2026', text: 'CarbonScope-TX received a Certificate of Demonstrated Excellence at the FortyGuard Hackathon’26.' },
  { date: 'Apr 2026', text: 'Joined the GeoScape Analytics Lab, University of the Punjab, as an undergraduate research intern.' },
  { date: 'Apr 2026', text: 'Attended “Open-Source GeoAI for Earth Observation”, a webinar led by Dr. Qiusheng Wu (ESGRS & MBRSC).' },
  { date: 'Oct 2025', text: '2nd position in the World Habitat Day Competition, Institute of Geography, University of the Punjab.' },
  { date: '[PLACEHOLDER: Month Year]', text: '[PLACEHOLDER: add new items at the top of the `news` list in src/data.js, e.g. talks, acceptances, awards]', placeholder: true },
]

// Publications and manuscripts. `type`: article | review | chapter.
// Fill `doi`, `pdf` or `url` when available; links appear automatically.
// `bibtex` is generated from these fields; `key` is the citation key.
export const publications = [
  {
    key: 'sarwar2026grace',
    type: 'review',
    title: 'Data-Driven Approaches for GRACE/GRACE-FO Downscaling: A Systematic Review (2021–2026)',
    authors: 'Sarwar, N., Waseem, H., Ahmad, A., Bukhari, S. S. B., Komal, I., Mehdi, M., Tipu, H. M. B., Shafi, S., Asim, S., Javed, M. A., & Waqar, M.',
    venue: 'Springer Nature journal',
    year: 2026,
    status: 'Submitted, October 2026',
    doi: '',
    pdf: '',
    url: '',
  },
  {
    key: 'hussain2026karakoram',
    type: 'article',
    title: 'Climate and Glacier Dynamics Fragment the Karakoram Mass-Balance Anomaly',
    authors: 'Hussain, I., …, Mehdi, M., et al.',
    venue: 'Journal of Hydrology',
    year: 2026,
    status: 'Submitted',
    doi: '',
    pdf: '',
    url: '',
  },
  {
    key: 'ahmad2026weighting',
    type: 'chapter',
    title: 'Spatially Adaptive Weighting for Composite Vulnerability Indexes in Heterogeneous Agricultural Landscapes of Punjab, Pakistan',
    authors: 'Ahmad, A., Mehdi, M., & Maqsood, U.',
    venue: 'Spatial Intelligence: Designing Composite Indexes through Geocomputation (Taylor & Francis)',
    year: 2026,
    status: 'Submitted',
    doi: '',
    pdf: '',
    url: '',
  },
  {
    key: 'gilani2026gis',
    type: 'chapter',
    title: 'GIS Applications for Monitoring and Pattern Identification',
    authors: 'Gilani, H., Bukhari, S. S. B., Tipu, H. M. B., Mehdi, M., & Ahmad, A.',
    venue: 'Elements of Smog Monitoring and Mitigation (Elsevier)',
    year: 2026,
    status: 'Submitted',
    doi: '',
    pdf: '',
    url: '',
  },
]

export const projects = [
  {
    name: 'GRIPS: Geospatial Research Index of Pakistan Studies',
    role: 'Co-developer, GeoScape Analytics Lab, 2026',
    text: 'A free literature-search app for Pakistan-focused GIS, remote sensing and environmental research. It searches several scholarly databases (OpenAlex, Semantic Scholar, CrossRef, arXiv), removes duplicates, and exports results to CSV and BibTeX. Version 1.0.0 is archived on Zenodo.',
    link: 'https://grips-gsal.netlify.app/',
    linkText: 'Open GRIPS',
    tags: ['Web app', 'Literature search', 'Open source'],
  },
  {
    name: 'CarbonScope-TX',
    role: 'FortyGuard Hackathon’26, Certificate of Demonstrated Excellence',
    text: 'An AI application for climate-resilience analysis built on FortyGuard’s hyperlocal temperature API.',
    link: 'https://muhammad-mehdi12.github.io/carbonscope-tx/',
    linkText: 'Open CarbonScope-TX',
    tags: ['GeoAI', 'Climate resilience'],
  },
  {
    name: 'HumanScape',
    role: 'Demography atlas',
    text: 'An interactive global atlas of population, births and deaths from 1950 to 2100, built from UN World Population Prospects.',
    link: 'https://muhammad-mehdi12.github.io/demography-atlas/',
    linkText: 'Open HumanScape',
    tags: ['Web map', 'Demography'],
  },
  {
    name: 'University of the Punjab campus map',
    role: 'Interactive web map',
    text: 'The first interactive web map of the Quaid-e-Azam Campus, Lahore.',
    link: 'https://huggingface.co/spaces/GEOMEHDI12/punjab_university_map',
    linkText: 'Open the campus map',
    tags: ['Web map'],
  },
  {
    name: 'Economic Wealth Dashboard',
    role: 'In progress',
    text: 'An interactive geospatial dashboard of economic wealth indicators.',
    link: 'https://geoscapeanalyticslab.github.io/Economic_Wealth_Dasboard/',
    linkText: 'Open the dashboard',
    tags: ['Dashboard', 'In progress'],
  },
]

// Teaching, tutoring and mentoring. Delete the placeholder items you do
// not need; the section hides itself if the list is empty.
export const teaching = [
  {
    when: '[PLACEHOLDER: Semester Year]',
    what: '[PLACEHOLDER: e.g. Teaching assistant / lab demonstrator, GIS Fundamentals, Institute of Geography]',
    detail: '[PLACEHOLDER: one line on what you did, e.g. led weekly QGIS lab sessions for 40 students]',
    placeholder: true,
  },
  {
    when: '[PLACEHOLDER: Year]',
    what: '[PLACEHOLDER: e.g. Peer tutoring in Python / Google Earth Engine for juniors at GSAL]',
    detail: '',
    placeholder: true,
  },
]

export const timeline = [
  {
    when: 'Apr 2026 – present',
    what: 'Undergraduate Research Intern, GeoScape Analytics Lab (GSAL), University of the Punjab, Lahore',
    link: 'https://geoscapeanalyticslab.github.io/',
    linkText: 'Visit the GeoScape Analytics Lab website',
    bullets: [
      'Working on snow cover and glacier-fed runoff in the Indus basin with Google Earth Engine, Python and machine learning.',
      'Applying GeoAI and machine-learning methods (CNNs, TensorFlow) to satellite data for climate-change monitoring.',
      'Analysed Urban Dry and Wet Island effects and groundwater dynamics with remote sensing and spatial analysis.',
      'Co-developed GRIPS, the lab’s literature-search app, and built web maps, dashboards and the lab’s official website.',
    ],
  },
  {
    when: 'Sep 2023 – Jun 2027 (expected)',
    what: 'BS Geography, University of the Punjab, Lahore',
    detail: 'CGPA 3.57 / 4.00 up to the 6th semester.',
  },
]

export const skills = [
  { group: 'Satellite hydrology data', items: 'GRACE/GRACE-FO mascons (JPL, CSR, GSFC), ERA5-Land, IMERG, MSWEP, CHIRPS, GLEAM, GLDAS, TerraClimate, PML-V2' },
  { group: 'GIS and remote sensing', items: 'Google Earth Engine, QGIS, ArcGIS Pro, HydroBASINS, MERIT Hydro, RGI 7.0' },
  { group: 'Python', items: 'geemap, leafmap, xarray, GeoPandas, Rasterio, rioxarray, GDAL, Shapely, NumPy, pandas, Matplotlib, machine learning' },
  { group: 'GeoAI', items: 'GeoAI for Earth observation, deep learning (CNNs, TensorFlow) for satellite image classification' },
  { group: 'Also', items: 'R, JavaScript for Earth Engine, NetCDF/HDF5, interactive web maps and dashboards, LaTeX' },
  { group: 'Languages', items: 'Urdu (native), English (professional working proficiency)' },
]

export const certificates = [
  { when: 'Sep 2026', name: 'Introduction to GeoAI', by: 'YouthMappers Academy' },
  { when: 'Aug 2026', name: 'FortyGuard Hackathon’26: Certificate of Demonstrated Excellence', by: 'FortyGuard' },
  { when: 'Jul 2026', name: 'CNNs with TensorFlow: Basics of Machine Learning', by: 'Coursera', link: 'https://coursera.org/verify/W58T5YV7SZMN' },
  { when: 'Jun 2026', name: 'Introduction to Python', by: 'Coursera', link: 'https://coursera.org/verify/IMZQ39U4F57Y' },
  { when: 'May 2025', name: 'Make an Impact with Modern Geo Apps', by: 'Esri' },
  { when: 'Mar 2025', name: 'Chinese for Beginners', by: 'Peking University (Coursera)', link: 'https://coursera.org/verify/UEUYTC4GQAOP' },
  { when: 'Dec 2024', name: 'Getting Started with CyberGIS', by: 'University of Illinois Urbana-Champaign (Coursera)', link: 'https://coursera.org/verify/HVRTP2LJRBM8' },
]

export const events = [
  { when: 'Apr 2026', name: 'Open-Source GeoAI for Earth Observation (webinar, led by Dr. Qiusheng Wu)', by: 'ESGRS and Mohammed Bin Rashid Space Centre' },
  { when: 'Dec 2025', name: 'Public Opinion on Climate Change in Lahore: field survey of 40 respondents and technical report', by: 'Field project' },
  { when: 'Oct 2025', name: '2nd Position, World Habitat Day Competition (“Sustainable Cities and Urban Geography”)', by: 'Institute of Geography, University of the Punjab' },
  { when: 'Oct 2025', name: 'One-Day Workshop on Differential GPS (DGPS)', by: 'Institute of Geography, University of the Punjab' },
  { when: 'Dec 2024', name: '1st National Geographical Conference: Sustainable Earth Resources and Planning', by: 'University of the Punjab' },
]

export const certificateFolder = 'https://drive.google.com/drive/folders/1rjVdltDWI8CXz_-ReIQACEXvkwXCnCfb'

export const contact = {
  blurb: 'I am happy to hear about Master’s positions, collaborations and data questions on the Upper Indus.',
  address: ['Institute of Geography', 'University of the Punjab', 'Quaid-e-Azam Campus, Lahore, Pakistan'],
}
