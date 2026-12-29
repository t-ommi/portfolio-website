# Open questions for project pages

Questions to answer so the **EV Charging Recommender System** and **Scene & Image Recognition** project pages can be finished. Each one notes what the site says now and what the repository shows.

Content lives in `src/App.tsx`: the project objects (`slug: 'ev-charging-recommender'` and `slug: 'scene-recognition'`) and the walkthrough slides in `projectSlides`.

## EV Charging Recommender System

Repository: https://github.com/t-ommi/EV-Charging-Recommender-System

### 1. Candidates per search

- **Site:** the walkthrough slide "Find charging stops" says *Candidates: Up to 50 per search*.
- **Repository:** `route_generation.py` defaults to `per_leg_candidate_limit=200` within a 10 km radius.
- **Question:** Which number is correct, 50 or 200, or did a different version use 50?

### 2. Your contribution to the evaluation

- **Site:** the Evaluation section summarises the report's experiments (number of estimators, reward schemes, selection methods, and the OEPE benchmark).
- **Question:** Is there anything you want to highlight that isn't in the report, such as insights, difficulties, or results you're most proud of?

### 3. Evaluation charts

- **Repository:** `images/` contains RMSE charts (`bench_line.png`, `esti_line.png`, `reward_line.png`, `selection_line.png`, plus bar versions).
- **Issue:** the benchmark chart's legend reads "66" and "67" instead of method names.
- **Question:** Do you want cleaned-up versions (with proper labels, for example "Proposed method" and "OEPE") added as slides on the project page?

### 4. Demo video

- **Repository:** `VideoDemo.mp4` (about 42 MB).
- **Question:** Should it be added to the project page, as on the ResearchRadar page? If so, a shorter or compressed version would load faster.

## Scene & Image Recognition

Repository: https://github.com/t-ommi/COMP3204-Scene-and-Image-Recognition

### 5. Run 1 settings and accuracy

- **Site:** the walkthrough slides say *16 × 16* tiny images, *k = 5*, and *22.1%* mean accuracy.
- **Repository:** the final `Run1.py` uses `size=(32, 32)` and `k=15`.
- **Question:** Which settings and accuracy should the page show?

### 6. Run 2 accuracy

- **Site:** the "Compare models" slide lists *Bag of Visual Words: 64.67%*, and the summary says ViT-B/16 was 25.3 percentage points higher.
- **Repository:** this number isn't recorded anywhere (Run 3's dense SIFT result, 74.33%, is in `resultforval.txt`).
- **Question:** Is 64.67% the Run 2 validation accuracy?

### 7. Your role

- **Repository:** `team.txt` lists four members (ai4g23, cy3g23, jj2a23, tc7g23).
- **Site:** the page currently says "we" throughout.
- **Question:** Which parts did you build (for example Run 1, Run 2, dense SIFT, HOG, or ViT)? The page can then say what you did, as the ResearchRadar page does.

### 8. ViT test-set result

- **Site:** reports *90.0%* validation accuracy for ViT-B/16.
- **Question:** Did you receive a score on the actual test set? If so, what was it?
