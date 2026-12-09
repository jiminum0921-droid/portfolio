/*
 * English detail content (modal). Same structure as ../assets/detail.js.
 * **bold** renders as bold text.
 */
window.DETAIL = {
  'ax1': {
    eyebrow: 'mAy-I · AX 1',
    title: 'Auto-drafting skill for contractor work orders',
    meta: 'Operations Support Intern · 2026.09 – 11 · Proposed, planned, built and shipped solo',
    sections: [
      { h: 'Problem', items: [
        'Turning a CCTV install/adjustment plan into a **work order** for contractors took **1h 39m per store** on average',
        'A bottleneck in the pipeline → **downstream work kept piling up**'
      ] },
      { h: 'Root cause', items: [
        'Information scattered across Notion and internal tools → searched again every time',
        'What makes a "good" work order lived only in reviewers\' heads (**tacit knowledge**) → extra review time'
      ] },
      { h: 'Approach', steps: [
        { t: '① Turn the workflow into an automated pipeline', items: [
          'Detect Slack requests and Notion status changes → start drafting automatically',
          'Collect scattered info → lay it out by the rules → upload to Drive → hand off to the next step'
        ] },
        { t: '② Turn tacit standards into rules', items: [
          'Compared **116** approved work orders with **18** review records',
          '→ **Codified** into **55** writing rules, **16** checklist items and **8** failure cases'
        ] },
        { t: '③ Add a harness for reliability', items: [
          'Internal tools are **read-only**; on mismatched data it only **flags "needs check"** instead of fixing',
          '**No upload** without enough evidence · must pass a **self-check** step before finishing',
          'AI drafts the repetitive parts / humans judge images and space → **a person signs off on the final output**'
        ] },
        { t: '④ Improve through use', items: [
          '4 pieces of teammate feedback → added to the checklist in **iterative improvement**'
        ] }
      ] },
      { h: 'Results', kpis: [
        { n: '60% faster', l: '1h 39m → 40m per store (77 stores)' },
        { n: 'In daily use', l: 'Used by the operations team after deployment' },
        { n: 'Done in 8 min', l: '9 stores went from request to upload with no human touch' },
        { n: '55 rules documented', l: 'Reviewer know-how turned into rules anyone can use' }
      ] }
    ],
    stack: ['Claude Code', 'Skills · Agent Harness', 'Browser automation (CDP)', 'python-pptx', 'Notion · Slack integration']
  },

  'ax2': {
    eyebrow: 'mAy-I · AX 2',
    title: 'Data labeling automation skill',
    meta: 'Operations Support Intern · 2026.09 – 11 · Codified label-shape rules to automate labeling',
    sections: [
      { h: 'Problem', items: [
        'About **160 stores**; shelves to analyze were labeled by hand for each store → **about 3 hours per store**',
        'An automation skill existed, but **it stalled because it was not accurate enough for real use**'
      ] },
      { h: 'Root cause', items: [
        'Models could find shelves, but never drew **clean label shapes that match the company rules**',
        'What a general model calls a "shelf" ≠ the company labeling rules',
        'The rules depended on each labeler\'s experience (**tacit knowledge**) → swapping models alone could not fix it'
      ] },
      { h: 'Approach', steps: [
        { t: '① Find the cause: 9+ approaches tested', items: [
          'Compared **9+ approaches** on the same **data**, from training YOLO to DINOv2 · CLIP, ConvNeXt, SAM 2 and Grounding DINO',
          'Reached **94%** top-3 shelf classification, but it dropped on unseen stores',
          '→ Cause: not model accuracy, but **labeling rules** that differ by store and labeler'
        ] },
        { t: '② Split the work: AI finds, code draws', items: [
          'What AI does well: finding **where** shelves are on the floor plan',
          'What AI does poorly: **drawing shapes** by company rules',
          '→ Rules were **codified in code** instead of left to AI'
        ] },
        { t: '③ Fix: rule-processing code', items: [
          'Takes the locations AI found and draws **clean label shapes** by company rules',
          '→ The issue that stalled the skill was **solved in code**, and **labeling automation became possible**'
        ] },
        { t: '④ Share: lessons learned at the AX meeting', items: [
          'Summarized approaches, results and why each was dropped, and **shared them at the AX development meeting**'
        ] }
      ] },
      { h: 'Results', kpis: [
        { n: '3 hrs per store → automated', l: 'Manual labeling that took about 3 hours per store can now be automated' },
        { n: 'Bottleneck found', l: 'The problem was label-shape rules, not the model, solved with rule code' },
        { n: '9+ approaches compared', l: 'Experiments decided what AI vs. code should handle' }
      ] }
    ],
    stack: ['Claude Code', 'YOLO', 'PyTorch', 'DINOv2 · CLIP', 'ConvNeXt', 'SAM 2', 'Grounding DINO']
  },

  'sdgs': {
    eyebrow: 'Project 01',
    title: 'Nakdong River ecology data dashboard',
    meta: 'UNSA · Busan Global SDGs Youth Camp · 2026.08 · Team of 6',
    links: [{ t: 'demo', u: 'https://jiminum0921-droid.github.io/SDGs_camp_team7/' }],
    image: '../img/project-sdgs.jpg',
    caption: 'Nakdong River ecology dashboard · 2026.08',
    sections: [
      { h: 'Background', items: [
        'Youth Special Rapporteur invited by Busan City, covering ecology (SDG 15)',
        'Field survey at the Nakdong River estuary + **interviews with 2 environmental groups**'
      ] },
      { h: 'Problem', items: [
        'Ecology **data** is scattered across agencies',
        'Algae counts for the same river differed by up to **~8,600×** between government and civic groups → a **data trust** problem',
        '→ Concluded the conflict could be eased by a **platform that makes the data transparent**'
      ] },
      { h: 'Approach', items: [
        'Traced why the numbers differed, starting from their sources, through interviews and field work',
        'Pulled algae alerts, water quality, ecology grades and migratory bird data from **public data APIs** into one screen',
        'Built it **map-first** → citizens can easily find algae and environment info for **where they live**',
        'As **Youth Special Rapporteur**, presented the recommendations to the **Busan City Council**'
      ] },
      { h: 'Results', kpis: [
        { n: '8,600× gap found', l: 'Algae counts for the same river (466,000 vs 54 cells/mL)' },
        { n: 'Dashboard launched', l: 'Scattered environmental data on one screen (live demo)' },
        { n: 'Policy input adopted', l: 'Included in the Busan Youth SDGs report · presented to City Council' }
      ] }
    ],
    stack: ['Public data APIs', 'Data visualization', 'Field interviews']
  },

  'heat-wave': {
    eyebrow: 'Project 02',
    title: 'Heat-safe smart city (LH COMPAS)',
    meta: 'LH · MOLIT COMPAS Spatial Analysis Competition · 2026.08 · Team',
    image: '../img/project-heat-wave.jpg',
    caption: 'Predicted felt temperature (PET) map of the new town',
    sections: [
      { h: 'Background', items: [
        'National spatial analysis competition: propose **heat-wave response** for new towns (Wangsuk · Changneung)',
        'Existing response = **adding facilities like cooling shelters and shades point by point**'
      ] },
      { h: 'Problem', items: [
        'No **data** diagnosing **which walking segments are hot**',
        'Common satellite land-surface temperature is rooftop-biased → misses heat and shade where people walk',
        'The new towns are not built yet → no measured **data** at all',
        'Users are policy makers → must explain **"where and why"** it is dangerous'
      ] },
      { h: 'Approach', steps: [
        { t: '① Change the metric: ground heat → felt heat', items: [
          'Compared land-surface temperature → mean radiant temperature (MRT) → **felt heat (PET)** and chose PET',
          'PET reflects sun, shade, wind, humidity and the human body',
          'Computed **284,039 cells** with QGIS **SOLWEIG** (30 m, 1 p.m.)'
        ] },
        { t: '② Fix the data myself', items: [
          'Found and corrected **CRS errors and outliers** in the national elevation data (DSM)',
          'No official tree data → **extracted trees myself** from Sentinel-2 vegetation index + height difference',
          'Built **9 variables**: sky openness, shade, building height, greenery, weather and more'
        ] },
        { t: '③ Choose an explainable model', items: [
          'Compared **5 models** (GWR · GWRF · RF · XGBoost · PyGRF) under the same conditions',
          'Judged not only accuracy but **"can it explain the cause for each cell"**',
          '→ Chose **PyGRF + SHAP**, which also captures regional differences (R² up to **0.92**)'
        ] },
        { t: '④ No data yet? Learn from similar cities', items: [
          'Trained on structurally similar **Bundang · Pangyo**',
          '→ **Applied to Wangsuk · Changneung** with XGBoost + SHAP to predict risk zones'
        ] },
        { t: '⑤ Propose routes, not just facilities', items: [
          'Compared the shortest route vs. **a heat-avoiding route**',
          '→ Proposed segments where shade breaks as **priority sites for facilities**'
        ] }
      ] },
      { h: 'Results', kpis: [
        { n: '75.5% risk zones found', l: 'PET ≥ 41°C, hot enough to make walking dangerous' },
        { n: 'Cause = lack of shade', l: 'Sky openness was the #1 cause in 98.9% of cells' },
        { n: 'Policy evidence', l: 'Explained "shade and routes over facilities" in policy makers\' terms' }
      ] }
    ],
    stack: ['QGIS · UMEP / SOLWEIG', 'GDAL · Rasterio', 'Google Earth Engine', 'PyGRF · GWR', 'XGBoost · SHAP', 'NetworkX']
  },

  'wildfire': {
    eyebrow: 'Project 03',
    title: 'Wildfire risk platform for Gangwon power infrastructure',
    meta: 'KMA Weather Big Data Contest · 2026.06 · Team of 2',
    links: [{ t: 'demo', u: 'https://jiminum0921-droid.github.io/Gangwon_fire_risk_platform/' }],
    image: '../img/project-wildfire.jpg',
    caption: 'H3 grid map of wildfire risk along Gangwon power lines',
    sections: [
      { h: 'Background', items: [
        'Wildfires in Gangwon raise the risk of **power equipment damage and outages**',
        'My role: wildfire **data** analysis · road-variable methodology · forest data preprocessing'
      ] },
      { h: 'Problem', items: [
        'Existing assessments use **district-level statistics** → no risk for each power pole',
        'Hard for maintenance staff to decide **where to inspect first**',
        'Forest, road and equipment **data** all came in different formats'
      ] },
      { h: 'Approach', steps: [
        { t: '① One unit for comparison: districts → hex grid', items: [
          'Standardized all of Gangwon into **4,822 H3 hexagon cells** instead of administrative borders'
        ] },
        { t: '② Unify mismatched data', items: [
          'Processed 2013 (raster) and 2019 (vector) forest type maps by format (Zonal Statistics · Vector Intersection)',
          'Built **49 variables** from roads, forest roads, hiking trails, pole locations and forest info',
          'Found QGIS statistics were computed as **approximations** → verified actual values myself'
        ] },
        { t: '③ A model that fits the data', items: [
          'Mixed categorical and continuous variables → **CatBoost · XGBoost hybrid**'
        ] },
        { t: '④ Make it readable at a glance', items: [
          'Normalized to a **rank-based 0–100 score** so outliers do not distort the map',
          'Deployed the results as a **web platform** → risk segments visible on the map right away'
        ] }
      ] },
      { h: 'Results', kpis: [
        { n: '26% high-risk found', l: '1,261 of 4,822 cells → segments to inspect first' },
        { n: 'February peaks', l: '704 cases in February, the most all year → when to inspect' },
        { n: 'Web platform shipped', l: 'Staff check risk directly on the map' }
      ] }
    ],
    stack: ['H3', 'CatBoost · XGBoost', 'QGIS · Zonal Statistics', 'GDAL', 'pandas']
  },

  'sahel': {
    eyebrow: 'Project 04',
    title: 'Unpaved road extraction and flood-vulnerable segment detection in the Sahel',
    award: 'First Prize · 2025 Ewha Spatial Big Data Analysis & Visualization Competition',
    meta: 'Sokoto, Nigeria · 2025.12 · Team of 2',
    image: '../img/project-sahel-detail1.jpg',
    caption: 'Unpaved roads extracted on satellite imagery',
    image2: ['../img/project-sahel-detail2.jpg', '../img/project-sahel.jpg'],
    caption2: ['Pre- vs. post-flood roads · washed-out segments detected', 'Close-up of riverside road layers after the flood'],
    sections: [
      { h: 'Background', items: [
        'Record **floods** hit the African Sahel (Chad · Niger · Nigeria) in 2024 → a large humanitarian crisis',
        'Roads washed out or cut off → **delayed delivery of food and medicine** → secondary harm like famine and disease',
        'Joined an MSF **Mapathon** → volunteers compared pre/post-flood satellite images by eye and traced roads by hand'
      ] },
      { h: 'Problem', items: [
        'Key unpaved roads are **missing from commercial maps** such as Google Maps and OSM',
        'Roads change with the seasons → static maps **cannot support rapid disaster response**',
        'A repetitive human task → judged it **could be replaced with deep learning**',
        'But there was **no training data** for Sahel terrain'
      ] },
      { h: 'Approach', steps: [
        { t: '① Build the training data myself', items: [
          'Collected ArcGIS Wayback **60 cm high-resolution imagery** (Sokoto, Nigeria)',
          '**Hand-labeled every** road centerline',
          'Applied a **3 m buffer (6 m total width)** to reflect real vehicle width + Dissolve for spatial continuity'
        ] },
        { t: '② Transfer learning from a pretrained model', items: [
          'Used Esri\'s road extraction **pretrained model** as the backbone',
          '**Fine-tuned** on Sahel data (20 epochs · batch 8) → converged and generalized with little data'
        ] },
        { t: '③ Detect pre/post-flood change', items: [
          'Compared pre- and post-flood road layers with **Raster Calculator**',
          '**Quantitatively detected washed-out and cut-off segments**, mainly in low-lying farmland'
        ] }
      ] },
      { h: 'Results', kpis: [
        { n: '0.92 accuracy', l: 'Recovered road shape and edges (mIoU 0.9167)' },
        { n: 'First Prize', l: 'Ewha Spatial Big Data Competition' },
        { n: 'Breaks auto-detected', l: 'Detours and cut-off segments identified → last-mile relief' }
      ] }
    ],
    stack: ['ArcGIS Pro', 'Wayback Imagery', 'Esri pretrained model', 'U-Net / ResNet', 'Transfer Learning', 'Raster Calculator']
  }
};
