# MANAWA rebuild — quality notes

## Changes in this build
- Reworked the practice generator to scale the pose count with the selected duration: 4 poses for 5 minutes, 6 for 10, 9 for 15, 12 for 20, 16 for 30, 21 for 45, 26 for 60, and 30 for longer sessions.
- Practices are assembled in an arrival, warm-up, main practice, cool-down and rest arc.
- Pose holds are allocated to add up exactly to the selected duration.
- The service-worker cache was versioned to v5 so returning users can receive the updated app.

## Important limitations
- The current SVG pose illustrations have not yet been redrawn to match the newly supplied reference image. The reference style is now the required art direction: detailed, anatomically graceful dark-brown contour line art, warm cream ground, and a soft ochre circle.
- The pose instructions and sequence logic remain drafts and need review by a qualified yoga teacher before being treated as an instructional product.
- This package has passed JavaScript syntax validation, but has not had a full browser/phone end-to-end test.


## Practice architecture refinement
- Added a distinct yoga-sequence catalogue with explicit labels for an accessible Sun Salutation adaptation, a Moon Salutation-inspired flow, and a MANAWA-created gentle Vinyasa wave.
- Added ready-made practice choices alongside the existing dynamic practice workflow.
- Traditional lineage-specific forms are not claimed as canonical; adaptations and inspired variations are labelled honestly.
- Curated practice builder honours excluded poses and prop availability, then scales the selected flow to the chosen duration.
- This remains a prototype: sequence order, repetition, timing, and safety/accessibility require qualified yoga-teacher review and real-device testing before public release.
