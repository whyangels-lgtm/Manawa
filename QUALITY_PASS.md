# MANAWA quality pass — content audit

## Data integrity
- 150 unique pose IDs and 50 unique sequence IDs.
- Every sequence pose reference resolves to a pose record.
- Every pose links to an individual SVG asset.
- Each pose has instructions, a modification/accessibility variation, a prop field, and descriptive alt text.

## Improvements in this pass
- Added accessibility and instruction-review status fields to each pose record.
- Added prop-option and effort metadata for future filtering.
- Added per-pose hold durations to all 50 sequences, proportionally weighted by pose category and summing to each sequence's stated duration.
- Updated the player to use those pose-specific durations and added pause/resume for the timer.
- Updated sequence selection to respect excluded poses and selected props where possible.

## Not yet certified
Pose instructions, anatomical illustrations, pose-to-pose transitions, and sequence intensity still require review by a qualified yoga teacher. Automated checks cannot certify safe alignment or individual suitability. The SVGs remain draft illustrations, not final hand-drawn instructional art.
