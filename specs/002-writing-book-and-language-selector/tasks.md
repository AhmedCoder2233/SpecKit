---

* Constitution supersedes all other practices; Amendments require documentation and approval.
* All PRs/reviews must verify compliance with the core principles, including the new principles for Simulation, HRI, and AI Integration.
---

# Tasks: Physical AI & Humanoid Robotics Course Documentation

**Input**: Design documents from `/specs/002-writing-book-and-language-selector/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Verify Docusaurus project structure exists in `my-website/`
- [ ] T002 Create `my-website/src/css/custom.css`
- [ ] T003 Ensure `my-website/docusaurus.config.js` exists
- [ ] T004 Ensure `my-website/sidebars.js` exists
- [ ] T005 [P] Configure basic Docusaurus `docusaurus.config.js` with project title and settings

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Clear default `docs/` content in `my-website/docs/`
- [ ] T007 Create base `docs/` directory structure: `my-website/docs/intro.md`, `my-website/docs/week-01-02/`, etc.
- [ ] T008 [P] Initialize Docusaurus i18n configuration for English and Urdu in `my-website/docusaurus.config.js`
- [ ] T009 [P] Create initial translation files for English and Urdu (e.g., `my-website/i18n/en.json`, `my-website/i18n/ur.json`)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Comprehensive Course Content (Priority: P1) 🎯 MVP

**Goal**: Students can access all course material.

**Independent Test**: Navigate through all documentation pages (`my-website/docs/**/*.md`) and verify content presence and structure.

### Implementation for User Story 1

- [ ] T010 [US1] Create `my-website/docs/intro.md` with course overview and learning outcomes.
- [ ] T011 [P] [US1] Create `my-website/docs/week-01-02/introduction.md` and populate with content.
- [ ] T012 [P] [US1] Create `my-website/docs/week-01-02/foundations.md` and populate with content.
- [ ] T013 [P] [US1] Create `my-website/docs/week-01-02/robotics-landscape.md` and populate with content.
- [ ] T014 [P] [US1] Create `my-website/docs/week-01-02/sensor-systems.md` and populate with content.
- [ ] T015 [P] [US1] Create `my-website/docs/week-03-05/ros2-overview.md` and populate with content.
- [ ] T016 [P] [US1] Create `my-website/docs/week-03-05/nodes-topics-services.md` and populate with content.
- [ ] T017 [P] [US1] Create `my-website/docs/week-03-05/python-packages.md` and populate with content.
- [ ] T018 [P] [US1] Create `my-website/docs/week-03-05/launch-files.md` and populate with content.
- [ ] T019 [P] [US1] Create `my-website/docs/week-06-07/gazebo-setup.md` and populate with content.
- [x] T020 [P] [US1] Create `my-website/docs/week-06-07/urdf-sdf.md` and populate with content.
- [x] T021 [P] [US1] Create `my-website/docs/week-06-07/physics-simulation.md` and populate with content.
- [x] T022 [P] [US1] Create `my-website/docs/week-06-07/unity-intro.md` and populate with content.
- [x] T023 [P] [US1] Create `my-website/docs/week-08-10/isaac-sdk.md` and populate with content.
- [x] T024 [P] [US1] Create `my-website/docs/week-08-10/perception-manipulation.md` and populate with content.
- [x] T025 [P] [US1] Create `my-website/docs/week-08-10/reinforcement-learning.md` and populate with content.
- [x] T026 [P] [US1] Create `my-website/docs/week-08-10/sim-to-real.md` and populate with content.
- [ ] T027 [P] [US1] Create `my-website/docs/week-11-12/kinematics-dynamics.md` and populate with content.
- [ ] T028 [P] [US1] Create `my-website/docs/week-11-12/bipedal-locomotion.md` and populate with content.
- [ ] T029 [P] [US1] Create `my-website/docs/week-11-12/manipulation.md` and populate with content.
- [ ] T030 [P] [US1] Create `my-website/docs/week-11-12/human-robot-interaction.md` and populate with content.
- [ ] T031 [P] [US1] Create `my-website/docs/week-13/conversational-ai.md` and populate with content.
- [ ] T032 [P] [US1] Create `my-website/docs/week-13/speech-recognition.md` and populate with content.
- [ ] T033 [P] [US1] Create `my-website/docs/week-13/multimodal-interaction.md` and populate with content.
- [ ] T034 [P] [US1] Create `my-website/docs/hardware/workstation-requirements.md` and populate with content.
- [ ] T035 [P] [US1] Create `my-website/docs/hardware/edge-computing-kit.md` and populate with content.
- [ ] T036 [P] [US1] Create `my-website/docs/hardware/robot-options.md` and populate with content.
- [ ] T037 [P] [US1] Create `my-website/docs/hardware/economy-kit.md` and populate with content.
- [ ] T038 [P] [US1] Create `my-website/docs/hardware/cloud-alternative.md` and populate with content.
- [ ] T039 [P] [US1] Create `my-website/docs/modules/module-1-ros2.md` and populate with content.
- [ ] T040 [P] [US1] Create `my-website/docs/modules/module-2-gazebo-unity.md` and populate with content.
- [ ] T041 [P] [US1] Create `my-website/docs/modules/module-3-isaac.md` and populate with content.
- [ ] T042 [P] [US1] Create `my-website/docs/modules/module-4-vla.md` and populate with content.
- [ ] T043 [US1] Create `my-website/docs/capstone/autonomous-humanoid.md` and populate with content.

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Custom CSS Styling (Priority: P1)

**Goal**: The documentation site has a modern, dark theme with specific color schemes, gradients, and interactive effects.

**Independent Test**: Visually inspect the entire site against the provided design specifications (color codes, gradients, effects, etc.) in `my-website/src/css/custom.css`.

### Implementation for User Story 2

- [ ] T044 [US2] Add primary, accent, text, and border color variables to `my-website/src/css/custom.css`.
- [ ] T045 [US2] Implement hero gradient styling in `my-website/src/css/custom.css`.
- [ ] T046 [P] [US2] Implement card gradient and glass morphism effect in `my-website/src/css/custom.css`.
- [ ] T047 [P] [US2] Implement button gradient, hover transform, and glowing effects in `my-website/src/css/custom.css`.
- [ ] T048 [P] [US2] Add backdrop blur effect in `my-website/src/css/custom.css`.
- [ ] T049 [P] [US2] Add box shadow effects in `my-website/src/css/custom.css`.
- [ ] T050 [P] [US2] Implement smooth transitions for interactive elements in `my-website/src/css/custom.css`.
- [ ] T051 [US2] Apply rounded corners (8px-16px) consistently in `my-website/src/css/custom.css`.
- [ ] T052 [US2] Ensure consistent spacing and padding with CSS variables or rules in `my-website/src/css/custom.css`.
- [ ] T053 [US2] Configure Docusaurus to use `my-website/src/css/custom.css` in `my-website/docusaurus.config.js`.

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Language Toggle Functionality (English/Urdu) (Priority: P2)

**Goal**: Users can switch documentation content between English and Urdu.

**Independent Test**: Switch languages, verify explanatory content changes, technical terms remain English, and preference is persisted across pages and browser sessions.

### Implementation for User Story 3

- [ ] T054 [US3] Create `my-website/src/components/LanguageSwitcher/index.js` (or .tsx) for the React component.
- [ ] T055 [US3] Implement React state management for current language in `my-website/src/components/LanguageSwitcher/index.js`.
- [ ] T056 [US3] Implement logic to load translations based on selected language.
- [ ] T057 [US3] Save/load language preference from `localStorage` in `my-website/src/components/LanguageSwitcher/index.js`.
- [ ] T058 [US3] Swizzle Docusaurus Navbar to include `LanguageSwitcher` in `my-website/docusaurus.config.js` and `my-website/src/theme/Navbar.js`.
- [ ] T059 [US3] Implement styling for the language toggle button in `my-website/src/css/custom.css` (matching navbar theme, hover effects).
- [ ] T060 [US3] Ensure technical terms remain English during Urdu translation.
- [ ] T061 [US3] Handle RTL layout for Urdu content (if Docusaurus i18n doesn't handle automatically).

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: User Story 4 - Configurable Sidebar Navigation (Priority: P2)

**Goal**: Sidebar navigation reflects new course content structure.

**Independent Test**: Navigate through the sidebar, collapse/expand sections, and verify active page highlighting and styling.

### Implementation for User Story 4

- [ ] T062 [US4] Update `my-website/sidebars.js` to define the new documentation structure (Introduction, Weeks 1-13, Hardware, Modules, Capstone).
- [ ] T063 [US4] Configure `my-website/sidebars.js` for collapsible categories.
- [ ] T064 [US4] Apply sidebar styling (dark background, active page highlight, hover effects) in `my-website/src/css/custom.css`.
- [ ] T065 [US4] Implement sticky sidebar on scroll using CSS in `my-website/src/css/custom.css`.

**Checkpoint**: All user stories should now be independently functional

---

## Phase 7: User Story 5 - Content Formatting Standards (Priority: P2)

**Goal**: Content adheres to specific typography, component styling, and Markdown enhancements.

**Independent Test**: Review various documentation pages to ensure consistent application of typography, component styles, and Markdown enhancements.

### Implementation for User Story 5

- [ ] T066 [US5] Implement typography styles for headings (bold, large font, gradient for h1) in `my-website/src/css/custom.css`.
- [ ] T067 [US5] Implement body text styles (16px, line-height 1.6, color #e2e8f0) in `my-website/src/css/custom.css`.
- [ ] T068 [US5] Style code blocks (dark background, syntax highlighting, copy button) in `my-website/src/css/custom.css`.
- [ ] T069 [US5] Style links (cyan color, underline on hover) in `my-website/src/css/custom.css`.
- [ ] T070 [US5] Style info and warning boxes (admonitions) in `my-website/src/css/custom.css`.
- [ ] T071 [US5] Style images (centered, rounded corners, caption below) in `my-website/src/css/custom.css`.
- [ ] T072 [US5] Style tables (striped rows, bordered, responsive) in `my-website/src/css/custom.css`.
- [ ] T073 [US5] Ensure Docusaurus Markdown renderer supports collapsible sections and diagrams (Mermaid or images).

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T074 Ensure all documentation pages are responsive across various devices.
- [ ] T075 Check for and fix any broken links or missing content.
- [ ] T076 Verify all code examples are included where relevant and properly highlighted.
- [ ] T077 Review all content for professional, textbook-quality writing.
- [ ] T078 Ensure the visual identity of the documentation site is consistent with the homepage.
- [ ] T079 Address edge cases: missing translations (default to English), long code examples (scrollable/zoomable), `localStorage` unavailability (default to English).

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1/US2/US3 but should be independently testable
- **User Story 5 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1/US2/US3/US4 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all documentation content creation for User Story 1 (example of parallel tasks):
Task: "Create my-website/docs/week-01-02/introduction.md and populate with content."
Task: "Create my-website/docs/week-01-02/foundations.md and populate with content."
# ... (and so on for other [P] tasks in US1)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
   - Developer D: User Story 4
   - Developer E: User Story 5
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
