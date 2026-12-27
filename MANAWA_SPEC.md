# MANAWA — Complete Product & Build Specification
**Tagline:** Return to your breath 
**Product:** Personal, body-inclusive yoga practice app 
**Platform:** Mobile-first installable Progressive Web App (PWA) 
**Primary goal:** A genuinely usable, personal yoga app that can be installed on a phone and used without a computer, subscription, or ongoing hosting dependency for core practice.

---

## 1. Product vision

MANAWA is a calm, beautifully illustrated personal yoga companion. It should feel like a thoughtful yoga journal rather than a gym, fitness tracker, or subscription product.

The app helps the user create and complete a yoga practice that suits how they feel, how much time they have, their preferred level of intensity, their available props, and the poses they do or do not want to practise.

The experience must be body-inclusive and practical. It must not assume that every conventional yoga pose is suitable for every body. Accessibility, comfort, useful modifications, and clear instruction take priority over performing advanced shapes.

### Product principles
1. **Daily-first:** The Today screen is the default home screen.
2. **Body-inclusive:** Use realistic, varied body proportions and accessible options.
3. **Personal control:** Users can exclude poses permanently, skip temporarily, favourite content, and adjust settings.
4. **Useful instruction:** Illustrations must teach body placement, not merely decorate the interface.
5. **Coherent sequencing:** Practices should follow sensible yoga structure, not be random collections of poses.
6. **Offline-first:** Core app features and all essential content must work offline after installation and initial caching.
7. **No subscription dependency:** No paid APIs, accounts, or recurring services are required for core use.
8. **Quiet visual identity:** Editorial, botanical, warm, natural, and subtly mid-century in character.

---

## 2. Confirmed product decisions

- App name: **MANAWA**
- Tagline: **Return to your breath**
- Initial content library: **150 yoga poses**
- Initial sequence library: **50 fully curated yoga sequences**
- Home screen: **Daily / Today**
- Guidance: **Both visual/written and optional voice guidance**
- Props supported: mat, two blocks, strap, bolster, cushion, blanket, and chair
- User can permanently exclude poses they do not want included in future practices.
- User can temporarily skip a pose without permanently excluding it.
- The app is intended to be used on a mobile phone after installation, not as a desktop-first product.
- No paid hosting or subscription should be needed for ongoing core use.

---

## 3. Important technical reality: installation and offline use

Build MANAWA as a mobile-first React + TypeScript + Vite PWA.

A PWA service worker normally requires a secure origin (HTTPS, or localhost during development) for its first installation. Therefore, the first installation needs a free HTTPS deployment or another supported secure-origin installation route. Do not claim that a normal website can be installed from an arbitrary local file.

After the app has been installed and its essential assets and content have been cached, core practice must work without the hosting site being available. No computer or local development server should be required for normal use.

The build must:
- Provide a valid web app manifest.
- Provide service-worker registration and offline caching.
- Support standalone display and a home-screen icon.
- Cache the app shell, styles, scripts, fonts, pose data, sequence data, illustrations, and essential audio assets.
- Display a clear offline state.
- Avoid blocking core use when optional online daily information cannot be refreshed.
- Include a simple deployment/installation guide with the free HTTPS first-install requirement explained honestly.

Target current iOS Safari home-screen installation and current Android Chromium-based installation. Test both where possible. Do not promise identical PWA behaviour on every browser.

---

## 4. Visual identity and art direction

### Overall look
Editorial, quiet luxury, botanical, natural, warm, and subtly mid-century. The app should feel calm and considered, with generous whitespace and strong typography. Avoid generic wellness-app gradients, loud fitness graphics, neon colours, excessive cards, and childish decoration.

### Colour palette
- Warm ivory: `#F2EADF`
- Sage: `#899486`
- Clay: `#B86D4D`
- Dusty blue: `#91A9AE`
- Charcoal: `#343633`
- Warm gold: `#C39A58`

Use warm ivory as the principal background, charcoal for readable text, and sage/clay/dusty blue/gold as restrained accents. Maintain accessible contrast.

### Typography
- Editorial serif headings, using a locally bundled font with a Cormorant Garamond-like character.
- Clean, highly legible sans-serif body text, using a locally bundled font with a DM Sans-like character.
- Bundle font files locally so typography works offline.
- Use a clear type scale and comfortable line spacing.

### Layout
- Mobile-first, responsive, safe-area aware.
- Generous whitespace and calm visual rhythm.
- Rounded corners used sparingly and consistently.
- Subtle botanical motifs and restrained linework.
- Bottom navigation on mobile.
- Avoid tiny tap targets; use accessible touch targets.

### New Zealand botanical artwork
Create original, consistent hand-drawn botanical line art inspired by:
- Ponga / silver fern
- Koru fern
- Kawakawa
- Mā­nuka
- Kōwhai
- Harakeke / flax
- Pōhutukawa

Use these as supporting artwork in the app, not as clutter. Do not use culturally significant motifs carelessly or imply that decorative use represents Māori cultural endorsement.

---

## 5. Mandatory yoga pose illustration system

**All 150 poses must have individual, original hand-drawn line-art illustrations. This is a core product requirement, not an optional enhancement or placeholder.**

### Illustration style
- Fine editorial ink linework.
- Charcoal or muted sage outlines, with restrained clay or gold accents where useful.
- Warm ivory or transparent backgrounds as appropriate to the layout.
- Minimal, purposeful shading.
- Consistent line weight, proportions, framing, and visual language across the full library.
- No photographs, stock yoga imagery, generic clip art, emojis, or cartoon figures.
- Do not reuse one generic figure image for multiple poses.

### Body representation
- Use natural, realistic, body-inclusive proportions, including curvier bodies.
- Avoid an exclusively thin fitness-model silhouette.
- Show comfortable, achievable positions rather than idealised extreme flexibility.
- Depict the actual pose accurately, including the orientation of the torso, pelvis, spine, arms, hands, knees, and feet.
- Show props in the correct position and proportion.
- When a pose is supported, show the support clearly.
- Where a modification materially changes the body position, provide a separate modification illustration where feasible.

### Instructional usefulness
Illustrations must make the pose understandable at a glance. They should clearly show:
- Where the hands and feet go.
- Which way the torso faces.
- The relationship of the pelvis, spine, and limbs.
- Whether the pose is seated, standing, kneeling, reclining, or supported.
- Which props are used and where they sit.
- Important alignment points without overloading the drawing.

Do not rely on illustration alone for safety or instruction. Pair each image with written steps, breathing cues, alignment notes, and modifications.

### Asset production and technical requirements
- One distinct illustration per pose, named using its stable pose ID.
- Prefer optimised SVG for clean scalable line art; use WebP or PNG only where appropriate.
- Store all illustration assets locally in the app bundle/cache.
- Ensure every illustration is available offline.
- Include descriptive alt text.
- Check that no image is missing, broken, mismatched, or duplicated unintentionally.
- Maintain an illustration manifest mapping pose IDs to exact asset paths.
- Include a visual QA pass at phone size and at enlarged detail size.
- If image generation is used to create artwork, inspect and correct anatomical inaccuracies before inclusion. Do not accept malformed hands, extra limbs, impossible joints, incorrect prop placement, or pose inaccuracies.

Suggested asset paths:
`public/poses/.svg`
`public/botanical/.svg`

---

## 6. Navigation and screens

Five primary navigation destinations:
1. **Today**
2. **Practice**
3. **Library**
4. **Saved**
5. **Settings**

Use a persistent mobile bottom navigation bar with clear labels and accessible icons.

### 6.1 Welcome / first-run setup
- Introduce MANAWA and its purpose.
- Explain that the app is body-inclusive and practices can be adapted.
- Let the user choose available equipment.
- Let the user set a preferred default duration and intensity.
- Explain voice guidance is optional.
- Explain that preferences and practice history are stored locally.
- Do not force account creation.

### 6.2 Today — daily home screen
This is the default landing screen.

Show:
- Current date.
- A short affirmation from the local affirmation library.
- Moon phase with a small original illustration, phase name, and illumination where available.
- Next relevant lunar event where available.
- Maramataka information only when a reliable, attributed source and relevant regional/traditional context are available.
- A suggested daily practice, with a short explanation of why it is suggested.
- A prominent **Start practice** / **Create practice** action.
- A quick way to select how the user is feeling and how much time they have.

The Today screen must remain uncluttered. Do not fill it with unnecessary metrics, streak pressure, calorie data, or social features.

### 6.3 Feeling / intention selector
Options:
- Tired
- Good
- Strong
- Tight
- Overwhelmed
- Skip / no preference

Use this input to influence practice selection, not to diagnose or make health claims.

### 6.4 Duration selector
Offer:
- 5 minutes
- 10 minutes
- 15 minutes
- 20 minutes
- 30 minutes
- 45 minutes
- 60 minutes

Allow a default duration in Settings.

### 6.5 Practice overview
Before starting, show:
- Practice title and purpose.
- Estimated total duration.
- Intensity.
- Number of poses.
- Props required and optional.
- Brief sequence outline.
- Start button.
- Option to regenerate or adjust duration/equipment.

### 6.6 Practice player
Show:
- Large pose line-art illustration.
- English pose name and Sanskrit name where appropriate.
- Clear written instructions.
- Breathing cue.
- Alignment reminders.
- Modifications and prop suggestions.
- Current pose timer and overall progress.
- Next pose preview.
- Controls: pause/resume, previous, next, skip, end.
- Optional voice guidance controls.

The player must remain legible and easy to operate with one hand. Prevent accidental ending or skipping where practical.

### 6.7 Pose detail
Show:
- Main illustration.
- Name and optional Sanskrit name.
- Description.
- Step-by-step entry and alignment instructions.
- Breathing cue.
- Exit instructions.
- Benefits phrased cautiously and without medical claims.
- Modifications.
- Precautions.
- Required and optional props.
- Difficulty and tags.
- Favourite toggle.
- Exclude-from-future-practices action.

### 6.8 Savasana
A dedicated final relaxation screen when the practice format permits.
- Calm botanical or moon artwork.
- Countdown timer.
- Optional breathing prompt.
- Silence as the default.
- Optional ambient sound only if locally bundled and properly licensed/original.
- Extend option.
- Clear finish action.

### 6.9 Completion
Show:
- Practice name and date.
- Actual elapsed duration.
- Completed and skipped poses.
- A simple feedback choice:
  - Loved it
  - Good
  - Too easy
  - Too challenging
  - Not quite right
- Save or favourite sequence.
- Repeat practice option.

Use feedback to make conservative, transparent adjustments to future recommendations. Do not claim sophisticated AI adaptation unless it is actually implemented and tested.

### 6.10 Pose library
- Search by English or Sanskrit name.
- Browse all poses.
- Filter by body area, yoga style, difficulty, props, and position.
- Position filters: standing, seated, kneeling, reclining, restorative, balance.
- Open pose details.
- Favourite pose.
- Exclude pose.
- Clearly distinguish excluded poses from favourites.

### 6.11 Saved
Include:
- Favourite poses.
- Excluded poses.
- Saved sequences.
- User-created sequences.
- Practice history.
- Repeat previous practice.

### 6.12 Settings
Include:
- Default duration.
- Preferred intensity.
- Available equipment.
- Voice guidance on/off.
- Voice rate where supported.
- Breathing prompts on/off.
- Ambient sound on/off.
- Text size.
- Reduced motion.
- High contrast option.
- Data export.
- Data restore.
- Reset local data with confirmation.

### 6.13 Sequence editor
Allow the user to:
- Create a sequence from the pose library.
- Add, remove, and reorder poses.
- Set hold durations.
- Add a warm-up and cool-down.
- Add Savasana.
- Save and edit the sequence.
- Preview estimated total duration.
- Validate that pose order and duration are sensible.

---

## 7. Yoga content library: 150 poses

Create 150 complete pose records with individual illustrations. Do not deliver empty records, placeholder names, or repeated generic instructions.

### Content quality requirements
Each pose record must include:
- Stable unique ID.
- English name.
- Sanskrit name where appropriate and verified.
- Plain-language description.
- Step-by-step instructions.
- Breathing cue.
- Alignment points.
- Entry instructions.
- Exit instructions.
- Modifications, including prop-supported options where useful.
- Precautions and contraindications, phrased conservatively.
- Difficulty.
- Accessibility tags.
- Body areas.
- Position.
- Yoga style tags.
- Required and optional equipment.
- Suggested duration.
- Illustration asset reference.
- Alt text.

### Accessibility and exclusions
Avoid making the app dependent on:
- Eagle arms or eagle legs.
- Headstands.
- Shoulder stands.
- Advanced arm balances.
- Deep bindings.
- Extreme flexibility.
- Highly compressive positions.

Do not include these as standard recommended poses. Where a pose in the broader library might be unsuitable or difficult, provide an accessible alternative and clear precautions. The user's excluded-pose list must always take priority over sequence generation.

### Suggested content distribution
These are approximate category targets; poses may belong to multiple categories:
- Standing: 30
- Seated: 25
- Kneeling: 15
- Reclining: 20
- Restorative: 15
- Balance / gentle strength: 15
- Twists / mobility: 15
- Breathing / relaxation: 15

The totals are tags/category coverage, not mutually exclusive counts. Ensure the final unique pose count is exactly 150.

### Example TypeScript data model
```ts
export interface YogaPose {
  id: string;
  name: string;
  sanskritName?: string;
  description: string;
  instructions: string[];
  breathingCue: string;
  alignment: string[];
  entryInstructions: string[];
  exitInstructions: string[];
  modifications: Modification[];
  precautions: string[];
  difficulty: "gentle" | "moderate";
  accessibilityTags: string[];
  bodyAreas: string[];
  positions: string[];
  yogaStyles: string[];
  equipmentRequired: string[];
  equipmentOptional: string[];
  estimatedDurationSeconds: number;
  illustration: string;
  illustrationAlt: string;
}
```

Add a `Modification` type with a name, explanation, equipment list, and optional illustration path.

---

## 8. Curated sequence library: 50 complete sequences

Create 50 genuinely usable, fully populated sequences. A title alone is not a sequence. Each must contain ordered pose references, hold durations, transitions, warm-up, cool-down, and Savasana where appropriate.

### Sequence concepts

**Gentle and grounding (1–10)**
1. Gentle Morning Flow
2. Grounded Hatha
3. Beginner's Yoga Flow
4. Slow Mobility Flow
5. Full Body Gentle Stretch
6. Evening Wind Down
7. Stress Release Flow
8. Restorative Reset
9. Gentle Back Care
10. Grounding Yoga

**Traditional / familiar (11–20)**
11. Modified Sun Salutation
12. Gentle Sun Salutation
13. Moon Salutation
14. Classical Hatha Flow
15. Standing Balance Flow
16. Warrior Flow
17. Mountain to Warrior
18. Chair and Standing Flow
19. Heart Opening Flow
20. Twisting Hatha Flow

**Mobility / flexibility (21–30)**
21. Hip Opening Flow
22. Seated Hip Mobility
23. Lower Back Release
24. Shoulder Mobility
25. Upper Body Release
26. Full Body Mobility
27. Hamstring and Calf Stretch
28. Side Body Stretch
29. Spinal Mobility
30. Gentle Full Body Flexibility

**Strength / stability (31–40)**
31. Gentle Core Strength
32. Standing Strength Flow
33. Warrior Strength
34. Glute Activation Flow
35. Balance and Stability
36. Functional Strength Yoga
37. Supported Chair Flow
38. Gentle Power Yoga
39. Posture and Back Strength
40. Full Body Strength and Stretch

**Specialised / restorative (41–50)**
41. Yin Yoga for Hips
42. Yin Yoga Full Body
43. Supported Restorative Yoga
44. Bedtime Yoga
45. Morning Energy Flow
46. Yoga for Tension Release
47. Seated Yoga
48. Yoga with Blocks
49. Yoga with Bolster
50. Deep Relaxation and Savasana

### Sequence record requirements
Each sequence must contain:
- Stable ID, title, and description.
- Purpose and style.
- Intensity.
- Suitable moods / intentions.
- Supported duration options.
- Ordered pose IDs.
- Per-pose hold duration.
- Transition instructions.
- Warm-up and cool-down structure.
- Savasana duration and instructions where appropriate.
- Required and optional props.
- Accessibility notes.
- A clear progression and sensible transitions.

### Example TypeScript data model
```ts
export interface SequencePose {
  poseId: string;
  holdSeconds: number;
  transitionInstructions?: string;
}

export interface YogaSequence {
  id: string;
  name: string;
  description: string;
  style: string[];
  intensity: "gentle" | "moderate";
  purpose: string[];
  moods: string[];
  supportedDurations: number[];
  poses: SequencePose[];
  warmUp: SequencePose[];
  coolDown: SequencePose[];
  savasanaSeconds: number;
  equipmentRequired: string[];
  equipmentOptional: string[];
  accessibilityNotes: string[];
}
```

---

## 9. Practice generation engine

The generator must select and adapt complete sequences intelligently. It must not randomly assemble unrelated poses.

### Inputs
- Selected mood / feeling.
- Selected duration.
- Preferred intensity.
- Available equipment.
- Permanently excluded poses.
- Favourite poses and sequences.
- Recent practice history.
- Optional preferred yoga styles.

### Selection rules
1. Start with the 50 curated sequence structures.
2. Filter sequences by duration, intensity, available equipment, and suitability.
3. Avoid repeating the same sequence too frequently where alternatives exist.
4. Consider mood and recent feedback.
5. Respect all permanently excluded poses.
6. Respect required equipment. Do not include a pose that requires unavailable equipment unless a validated no-equipment substitution exists.
7. Preserve the intended structure and progression of the sequence.
8. Prefer a safe, accessible substitution with the same functional role when a pose is excluded.
9. If no suitable substitution exists, omit the pose and recalculate the sequence duration.
10. Ensure the final sequence duration fits the selected duration, including transitions, breathing, warm-up, cool-down, and Savasana.
11. Do not silently reintroduce excluded poses.
12. Show the user the generated practice before it starts.

### Duration calculation
Calculate actual practice time from:
- Warm-up holds.
- Main pose holds.
- Transitions.
- Breathing pauses.
- Cool-down.
- Savasana.

The following are approximate pose-count ranges, not fixed rules:
- 5 minutes: 3–4 poses
- 10 minutes: 5–7 poses
- 15 minutes: 7–10 poses
- 20 minutes: 9–12 poses
- 30 minutes: 12–16 poses
- 45 minutes: 16–21 poses
- 60 minutes: 20–26 poses

The actual duration must be based on the timed content, not pose count alone. Display a realistic estimate and avoid padding a short practice with unnecessary poses.

### Feedback adaptation
Use completion feedback and history to make simple, explainable changes:
- Too challenging: prefer gentler options and supported modifications.
- Too easy: modestly increase intensity where appropriate.
- Loved it: modestly increase the chance of recommending similar sequences.
- Not quite right: reduce the likelihood of that sequence or its defining style.
- Never override permanent exclusions or equipment restrictions.

---

## 10. Props and equipment

Support:
- Yoga mat.
- Two blocks.
- Strap.
- Bolster.
- Cushion.
- Blanket.
- Chair.

Every pose and sequence must distinguish required from optional equipment. The generator must filter or substitute according to the user's selected equipment.

Illustrations must show the actual props used, positioned correctly.

---

## 11. Voice guidance and audio

Voice guidance is optional; the app must be fully usable without it.

### Requirements
- Use device-native text-to-speech where supported; do not depend on a paid speech API.
- Provide controls to enable/disable voice.
- Provide repeat-instruction control.
- Provide adjustable speech rate where supported.
- Provide optional breathing prompts.
- Pause/resume voice when the practice is paused.
- Do not speak continuously or overwhelm the user.
- Respect device accessibility settings where possible.
- Clearly handle unsupported browsers without breaking the practice player.

Ambient audio is optional and must be locally bundled, licensed, or original. Silence is the default.

---

## 12. Daily content: affirmations, moon phase, and Maramataka

### Affirmations
- Include at least 100 original, locally stored affirmations.
- Keep language grounded, kind, inclusive, and non-prescriptive.
- Avoid toxic positivity, body judgement, weight-loss messaging, or claims that affirmations treat health conditions.
- Rotate affirmations without requiring internet access.

### Moon phase
- Calculate the astronomical moon phase locally using a documented algorithm.
- Show phase name and a reasonable illumination estimate.
- Identify the next relevant lunar event where feasible.
- Do not require an online API for basic moon information.
- Make clear that astronomical moon phase is not the same thing as Maramataka.

### Maramataka
- Treat Maramataka as distinct from generic moon-phase data.
- Do not invent Māori lunar-calendar meanings or imply that all iwi and regions use one identical calendar.
- Any Maramataka content must come from a reliable, attributed source and identify its source, region, and tradition where that information is available.
- If reliable local content is unavailable or offline, show a clear unavailable/last-updated state rather than fabricating an entry.
- Cache verified content for offline display and show its source and date.
- Keep the feature optional and respectful; do not present it as universal Māori guidance.

---

## 13. Local data and privacy

Core personal data should remain on the device. No account is required.

Use:
- **IndexedDB** for larger structured content, practice history, and user-created sequences where appropriate.
- **LocalStorage** for lightweight settings and preferences.
- A versioned local data schema and migration approach.

Persist:
- Favourites.
- Excluded poses.
- User equipment.
- Default duration and intensity.
- Voice and display settings.
- Saved sequences.
- Custom sequences.
- Practice history and feedback.
- Cached daily content and its source metadata.

Provide:
- Export of user data to a portable JSON file.
- Restore/import with validation and confirmation.
- Reset local data with a clear warning and confirmation.
- No analytics or tracking by default.
- No personal data sent to a server for core functionality.

---

## 14. Technical architecture

### Stack
- React
- TypeScript
- Vite
- HTML5
- CSS (or a lightweight styling approach that does not add unnecessary complexity)
- PWA manifest and service worker
- IndexedDB for structured local data
- LocalStorage for small preferences
- Vitest for unit tests
- Playwright for end-to-end tests

Avoid a backend unless a clearly justified optional feature requires one. Core app functionality must not depend on a backend.

### Suggested project structure
```text
manawa/
  public/
    icons/
    botanical/
    poses/
    audio/
    manifest.json
  src/
    app/
    components/
    pages/
    navigation/
    data/
      poses/
      sequences/
      affirmations/
      maramataka/
    services/
      sequenceGenerator/
      durationCalculator/
      moonPhase/
      localStorage/
      indexedDb/
      offline/
      exportImport/
    hooks/
    types/
    utils/
    styles/
    tests/
  MANAWA_SPEC.md
  README.md
  package.json
```

### Engineering requirements
- Strict TypeScript; avoid `any`.
- Reusable components and clear separation of data, logic, and presentation.
- Stable IDs for all poses and sequences.
- No secrets or API keys in the client.
- Graceful error and empty states.
- No dead buttons or inert controls.
- No placeholder pages or fake functionality in the claimed finished build.
- Avoid unnecessary dependencies and large bundles.
- Lazy-load nonessential screens/assets where appropriate without breaking offline use.
- Respect reduced-motion settings.
- Include keyboard and screen-reader accessibility where practical.
- Ensure safe-area insets and mobile viewport behaviour are correct.

---

## 15. Suggested component inventory

- `AppShell`
- `BottomNavigation`
- `TodayScreen`
- `AffirmationCard`
- `MoonPhasePanel`
- `MaramatakaPanel`
- `DailyPracticeSuggestion`
- `FeelingSelector`
- `DurationSelector`
- `PracticeOverview`
- `PracticePlayer`
- `PoseIllustration`
- `PoseInstructions`
- `PoseTimer`
- `PracticeProgress`
- `VoiceGuidanceControls`
- `SavasanaScreen`
- `PracticeCompletion`
- `PoseLibrary`
- `PoseSearch`
- `PoseFilters`
- `PoseDetail`
- `FavouriteButton`
- `ExcludePoseControl`
- `SavedScreen`
- `SequenceEditor`
- `SettingsScreen`
- `DataExportImport`

---

## 16. Safety, accessibility, and content standards

- Provide general educational yoga guidance, not medical diagnosis or treatment.
- Use cautious language for benefits.
- Include relevant precautions and accessible modifications.
- Encourage users to stop if they experience pain, dizziness, or unusual symptoms.
- Do not pressure users to push through discomfort.
- Avoid claims that yoga will cure or treat a medical condition.
- Never automatically override a user's excluded-pose list.
- Make controls accessible with labels, focus states, and adequate contrast.
- Support larger text and reduced motion.
- Ensure instructions are readable and understandable without audio.
- Do not rely on colour alone to communicate status.
- Avoid streaks, guilt-based prompts, calorie counts, weight-loss framing, and competitive scoring.

---

## 17. Testing and quality assurance

### Content validation
Automated checks must verify:
- Exactly 150 unique pose records.
- Exactly 50 complete sequence records.
- Every sequence pose reference resolves to a valid pose.
- Every pose has a valid illustration path and alt text.
- Every illustration asset exists.
- No accidental duplicate illustration paths where unique art is required.
- Every sequence has meaningful instructions and valid durations.
- Required equipment is declared correctly.
- Excluded poses are never generated.
- Modifications and substitutions reference valid records.

### Logic tests
Test:
- Sequence filtering by mood, duration, intensity, equipment, and exclusions.
- Substitution logic.
- Behaviour when no substitution exists.
- Duration calculations including transitions and Savasana.
- No accidental overrun of the selected duration beyond a clearly disclosed tolerance.
- History-based repetition avoidance.
- Feedback adaptation.
- Moon-phase calculations across known test dates.
- Local data persistence.
- Export and restore validation.

### Player tests
Test:
- Start, pause, resume, previous, next, skip, and end.
- Timer behaviour when the screen is backgrounded or the device is locked, within browser limitations.
- Voice controls and unsupported TTS behaviour.
- Savasana completion and extension.
- Completion summary and feedback persistence.

### Offline tests
- Install the PWA.
- Load the app once online.
- Switch to airplane mode.
- Relaunch the installed app.
- Confirm all core screens, 150 pose records, 50 sequences, illustrations, saved data, and practice player work offline.
- Confirm optional online daily content displays cached/last-updated information gracefully.

### End-to-end acceptance test
1. Install MANAWA on a phone using the documented secure installation route.
2. Complete first-run setup.
3. Open Today and view affirmation and moon information.
4. Choose a feeling and a 15-minute practice.
5. Generate and inspect the practice.
6. Start it and use pause/resume/next/skip.
7. Complete a practice and save feedback.
8. Exclude a pose permanently.
9. Generate another practice and verify that pose is absent.
10. Close and reopen the app.
11. Verify preferences, exclusions, favourites, and history persist.
12. Switch to airplane mode and repeat core app use.
13. Export and restore local data.

Do not claim a test passed unless it was actually run.

---

## 18. Delivery milestones

Build in milestones. Keep the app runnable throughout.

### Milestone 1 — Foundation
- Inspect the existing repository before changing it.
- Set up React, TypeScript, Vite, design tokens, routing/navigation, and responsive shell.
- Build the primary screens and design system.
- Confirm the app runs on a phone-sized viewport.

### Milestone 2 — Content and artwork
- Create all 150 complete pose records.
- Create all 50 complete sequences.
- Create at least 100 affirmations.
- Produce the full individual line-art illustration set and botanical assets.
- Validate content and asset references.

### Milestone 3 — Practice generator
- Implement filtering, sequence selection, substitutions, exclusion rules, and duration calculation.
- Add unit tests.

### Milestone 4 — Practice player
- Implement pose display, instructions, timers, progress, navigation, Savasana, and completion.
- Add optional device-native voice guidance.

### Milestone 5 — Personalisation
- Implement favourites, permanent exclusions, temporary skips, history, feedback, saved sequences, and sequence editor.
- Implement local persistence.

### Milestone 6 — Daily features
- Implement affirmation rotation and local moon calculation.
- Add Maramataka only with verified and attributed source content.

### Milestone 7 — Offline PWA
- Implement manifest, icons, service worker, cache strategy, install guidance, offline states, and data export/restore.
- Test offline operation on target mobile browsers.

### Milestone 8 — QA and polish
- Run all automated and end-to-end tests.
- Check all illustrations and written content.
- Fix accessibility, responsive layout, performance, and console errors.
- Update README with build, deployment, installation, and offline instructions.

---

## 19. Copilot Agent instructions

Use the following instructions when building:

1. Inspect the existing repository and its current state before making changes.
2. Read this entire `MANAWA_SPEC.md` before implementation.
3. Create and maintain a milestone checklist in the README or a progress file.
4. Build milestones in order, keeping the app runnable at each stage.
5. Do not replace required functionality with placeholders, mock screens, fake data, or TODO comments.
6. Do not claim the 150 poses, 50 sequences, or illustrations are complete until all records and assets exist and validation passes.
7. Do not create generic repeated pose illustrations to satisfy the asset count.
8. Validate anatomical accuracy and instructional clarity of every pose illustration.
9. Run the relevant tests after each milestone and report exact results.
10. If an external source, deployment, or asset-generation capability is unavailable, state the limitation and provide a concrete next step; do not fabricate success.
11. Keep the design faithful to the specified MANAWA visual identity.
12. Prioritise the mobile experience and real offline use.
13. Do not introduce paid services, account requirements, or recurring hosting dependencies for core functionality.
14. At completion, provide:
    - A summary of implemented features.
    - Exact test commands and actual results.
    - Any remaining limitations.
    - Instructions for first installation on iPhone and Android.
    - Confirmation of what works offline.
    - A list of any content or illustration work that remains incomplete.

---

## 20. Definition of done

MANAWA is ready only when:
- It installs on a supported phone as a standalone app.
- The Today screen is the default landing experience.
- All 150 poses have complete data and individual, accurate line-art illustrations.
- All 50 sequences are fully populated and validated.
- The generator produces coherent practices that fit the chosen time.
- Equipment and permanent exclusions are always respected.
- Temporary skip and permanent exclusion are distinct.
- Written instructions and optional voice guidance work.
- The practice player, timers, Savasana, and completion flow work.
- Favourites, settings, history, and custom sequences persist locally.
- Export and restore work.
- Core functionality works offline after initial installation and caching.
- There are no broken illustrations, placeholder screens, dead controls, or unhandled errors in normal use.
- Tests have been run and results reported honestly.
- The user can use the installed app without a computer, local server, subscription, or ongoing paid hosting for core practice.

**The central quality test:** MANAWA must feel like a complete, personal yoga companion—not a prototype that merely looks finished.