# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Added support for 4-set Venn diagrams (`setsCount={4}`).
- New underlying mathematical generation using TikZ-based ellipses to seamlessly render 4 overlapping sets and all 15 permutations.

### Changed
- Refactored `App.tsx` example app to reset default values sequentially (e.g. 1-15 for 4-set, 1-7 for 3-set) upon toggling diagram modes.
- Recalculated and optimized the label positioning to perfectly center values within their geometric intersection bounds across all modes (2, 3, and 4 sets).
- Hand-tuned the `ABC`, `ABD`, and `ABCD` label center points in the 4-set diagram to align perfectly within their designated crescents and diamonds.

### Fixed
- Fixed an issue where text labels in complex intersections were rendering in the corner of sections rather than centrally.
- Corrected left/right orientation and spatial placement for labels mapped to multi-set intersections.
