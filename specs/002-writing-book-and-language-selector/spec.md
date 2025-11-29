# Feature Specification: Physical AI & Humanoid Robotics Course Documentation

**Feature Branch**: `002-writing-book-and-language-selector`
**Created**: 2025-11-28
**Status**: Draft
**Input**: User description: "## Objective
Replace the default Docusaurus `docs/` folder content with comprehensive Physical AI & Humanoid Robotics course material. Implement custom CSS styling with modern color schemes and add language toggle functionality (English/Urdu).

## Step 1: Content Structure

### Create Documentation Hierarchy

Replace entire `docs/` folder with the following structure:
```
docs/
├── intro.md
├── week-01-02/
│   ├── introduction.md
│   ├── foundations.md
│   ├── robotics-landscape.md
│   └── sensor-systems.md
├── week-03-05/
│   ├── ros2-overview.md
│   ├── nodes-topics-services.md
│   ├── python-packages.md
│   └── launch-files.md
├── week-06-07/
│   ├── gazebo-setup.md
│   ├── urdf-sdf.md
│   ├── physics-simulation.md
│   └── unity-intro.md
├── week-08-10/
│   ├── isaac-sdk.md
│   ├── perception-manipulation.md
│   ├── reinforcement-learning.md
│   └── sim-to-real.md
├── week-11-12/
│   ├── kinematics-dynamics.md
│   ├── bipedal-locomotion.md
│   ├── manipulation.md
│   └── human-robot-interaction.md
├── week-13/
│   ├── conversational-ai.md
│   ├── speech-recognition.md
│   └── multimodal-interaction.md
├── hardware/
│   ├── workstation-requirements.md
│   ├── edge-computing-kit.md
│   ├── robot-options.md
│   ├── economy-kit.md
│   └── cloud-alternative.md
├── modules/
│   ├── module-1-ros2.md
│   ├── module-2-gazebo-unity.md
│   ├── module-3-isaac.md
│   └── module-4-vla.md
└── capstone/
    └── autonomous-humanoid.md
```

## Step 2: Content Details

### intro.md
- Course overview
- Focus and theme (AI Systems in the Physical World, Embodied Intelligence)
- Goal: Bridging digital brain and physical body
- Four main modules summary
- Why Physical AI matters
- Learning outcomes (6 key points)
- Assessment overview

### Weekly Content (week-01-02 through week-13)
Each week folder contains:
- Detailed lessons based on weekly breakdown
- Code examples where applicable
- Diagrams and illustrations
- Practical exercises
- Key concepts summary
- Further reading resources

### Hardware Section
Comprehensive documentation covering:
- Digital Twin Workstation specs (GPU: RTX 4070 Ti+, CPU: i7 13th Gen+, RAM: 64GB DDR5, OS: Ubuntu 22.04)
- Physical AI Edge Kit (Jetson Orin Nano, RealSense D435i, IMU, ReSpeaker)
- Robot options (Unitree Go2, G1, alternatives)
- Economy Jetson Student Kit (~$700 breakdown)
- Cloud-Native Lab option (AWS g5.2xlarge, cost calculations)
- Setup guides and troubleshooting

### Modules Section
Deep dive into each module:
- Module 1: ROS 2 architecture, nodes, topics, services, rclpy, URDF
- Module 2: Gazebo physics, Unity rendering, sensor simulation
- Module 3: NVIDIA Isaac Sim, Isaac ROS, VSLAM, Nav2
- Module 4: Voice-to-Action (Whisper), LLM planning, capstone project

### Capstone Section
- Complete autonomous humanoid project
- Voice command → Path planning → Navigation → Object identification → Manipulation
- Implementation guide
- Assessment criteria

## Step 3: Custom CSS Styling

### File Location
`src/css/custom.css`

### Color Scheme
Apply these color codes throughout:

**Primary Colors:**
- Background Dark: `#020617`
- Background Secondary: `#0f172a`
- Background Tertiary: `#1e293b`

**Accent Colors:**
- Cyan Primary: `#06b6d4`
- Cyan Light: `#22d3ee`
- Cyan Lighter: `#67e8f9`
- Blue Primary: `#2563eb`
- Blue Light: `#3b82f6`
- Purple Primary: `#a855f7`
- Purple Light: `#c084fc`
- Pink: `#ec4899`

**Text Colors:**
- Primary Text: `#ffffff`
- Secondary Text: `#e2e8f0`
- Tertiary Text: `#cbd5e1`
- Muted Text: `#94a3b8`

**Border Colors:**
- Primary Border: `#334155`
- Secondary Border: `#475569`
- Accent Border: `#64748b`

### Gradient Combinations
- Hero Gradient: `linear-gradient(135deg, #06b6d4 0%, #2563eb 50%, #a855f7 100%)`
- Card Gradient: `linear-gradient(135deg, rgba(30, 41, 59, 0.5) 0%, rgba(15, 23, 42, 0.5) 100%)`
- Button Gradient: `linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)`
- Text Gradient: `linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #a855f7 100%)`

### Effects
- Backdrop blur: `backdrop-filter: blur(20px)`
- Box shadows: `0 25px 50px -12px rgba(0, 0, 0, 0.5)`
- Hover transform: `transform: scale(1.05)`
- Smooth transitions: `transition: all 0.3s ease`

### Styling Requirements
- Dark theme throughout (matching provided CSS)
- Gradient backgrounds for hero sections
- Glass morphism effect on cards
- Smooth hover animations
- Rounded corners (8px-16px)
- Glowing effects on interactive elements
- Consistent spacing and padding

## Step 4: Language Toggle Implementation

### Feature Requirements
Add language switcher button in the navbar (top-right area)

### UI Component
- Toggle button displaying current language
- Icon: Globe or language symbol
- Default: English (EN)
- Alternative: Urdu (اردو)
- Visual feedback on click

### Functionality
1. **State Management**: Use React state to track current language
2. **Content Switching**:
   - Store translations in separate JSON files or database
   - Swap content dynamically based on selected language
   - Maintain page structure and formatting
3. **Persistence**: Save language preference in browser localStorage
4. **Scope**: Apply to all documentation pages, not homepage

### Technical Implementation
- Create custom React component for language switcher
- Use Docusaurus swizzling to add to navbar
- Implement translation system (i18n or custom)
- Handle RTL (Right-to-Left) layout for Urdu if needed
- Keep technical terms (ROS 2, NVIDIA Isaac, etc.) in English
- Translate explanatory text only

### Button Styling
- Match navbar theme
- Gradient background on hover (cyan to blue)
- Smooth transition effect
- Clear label: "EN" | "اردو"
- Icon + text layout

## Step 5: Sidebar Configuration

### Update docusaurus.config.js
Configure sidebar to reflect new documentation structure:
- Introduction
- Weeks 1-13 (collapsible sections)
- Hardware Requirements
- Modules (4 main sections)
- Capstone Project

### Sidebar Styling
- Dark background matching theme
- Active page highlighted with cyan accent
- Hover effects with smooth transitions
- Collapsible categories with icons
- Sticky sidebar on scroll

## Step 6: Content Formatting Standards

### Typography
- Headings: Bold, large font, gradient text for h1
- Body text: 16px, line-height 1.6, color #e2e8f0
- Code blocks: Dark background with syntax highlighting
- Links: Cyan color (#22d3ee), underline on hover

### Components
- Info boxes: Light blue background with border
- Warning boxes: Orange/yellow accent
- Code blocks: Dark with copy button
- Images: Centered, rounded corners, caption below
- Tables: Striped rows, bordered, responsive

### Markdown Enhancements
- Use admonitions for important notes (:::tip, :::warning)
- Add collapsible sections for long content
- Include diagrams using Mermaid or images
- Code snippets with language tags for proper highlighting

## Expected Outcome
A fully-styled, professionally designed documentation site with:
- Complete course content (13 weeks + hardware + modules + capstone)
- Modern dark theme with cyan/blue/purple accents
- Smooth animations and hover effects
- Language toggle (English ⇄ Urdu)
- Intuitive navigation and sidebar
- Responsive design for all devices
- Consistent visual identity matching homepage

## Quality Checklist
- [ ] All 13 weeks of content documented
- [ ] Hardware section complete with specs and costs
- [ ] Custom CSS applied consistently
- [ ] Color scheme matches provided codes
- [ ] Language toggle functional
- [ ] Sidebar navigation logical and complete
- [ ] All pages responsive
- [ ] No broken links or missing content
- [ ] Code examples included where relevant
- [ ] Professional, textbook-quality writing
"

* The Constitution supersedes all other practices; Amendments require documentation and approval.
* All PRs/reviews must verify compliance with the core principles, including the new principles for Simulation, HRI, and AI Integration.

### User Story 1 - Comprehensive Course Content (Priority: P1)

As a student, I want to access comprehensive Physical AI & Humanoid Robotics course material, organized into weekly lessons, hardware requirements, modules, and a capstone project, so that I can learn about the subject effectively.

**Why this priority**: This is the core content delivery and primary value of the site. Without it, other features are irrelevant.

**Independent Test**: Can be fully tested by navigating through all documentation pages and verifying content presence and structure.

**Acceptance Scenarios**:

1.  **Given** I am on the documentation site, **When** I navigate to `docs/intro.md`, **Then** I see the course overview, focus, goals, module summaries, why Physical AI matters, learning outcomes, and assessment overview.
2.  **Given** I am on the documentation site, **When** I navigate to any weekly content page (e.g., `docs/week-01-02/introduction.md`), **Then** I see detailed lessons, code examples (if applicable), diagrams, illustrations, practical exercises, key concepts summary, and further reading resources.
3.  **Given** I am on the documentation site, **When** I navigate to the `docs/hardware/workstation-requirements.md` page, **Then** I see comprehensive documentation covering digital twin workstation specs, physical AI edge kit, robot options, economy student kit, and cloud-native lab options.
4.  **Given** I am on the documentation site, **When** I navigate to a module page (e.g., `docs/modules/module-1-ros2.md`), **Then** I see a deep dive into the module's topics.
5.  **Given** I am on the documentation site, **When** I navigate to `docs/capstone/autonomous-humanoid.md`, **Then** I see details about the complete autonomous humanoid project, implementation guide, and assessment criteria.

---

### User Story 2 - Custom CSS Styling (Priority: P1)

As a user, I want the documentation site to have a modern, dark theme with specific color schemes, gradients, and interactive effects, so that the learning experience is visually appealing and engaging.

**Why this priority**: Visual styling is crucial for user engagement and brand identity. A well-designed UI improves readability and overall user experience.

**Independent Test**: Can be fully tested by visually inspecting the entire site against the provided design specifications (color codes, gradients, effects, etc.).

**Acceptance Scenarios**:

1.  **Given** I am on any page of the documentation site, **When** I view the page, **Then** the site displays a dark theme with the specified primary, accent, text, and border colors.
2.  **Given** I am on the homepage, **When** I view the hero section, **Then** it displays with the specified hero gradient.
3.  **Given** I am on a page with cards, **When** I view a card, **Then** it displays with a glass morphism effect and the specified card gradient.
4.  **Given** I am on a page with interactive elements (e.g., buttons), **When** I hover over them, **Then** they display the specified hover transform, glowing effects, and smooth transitions.
5.  **Given** I view any element on the site, **Then** it has rounded corners (8px-16px) and consistent spacing/padding.

---

### User Story 3 - Language Toggle Functionality (English/Urdu) (Priority: P2)

As a user, I want to be able to switch the documentation content between English and Urdu using a button in the navbar, so that I can consume the course material in my preferred language.

**Why this priority**: Language support enhances accessibility and caters to a broader audience, improving the overall reach and usability of the course.

**Independent Test**: Can be fully tested by switching languages and verifying that the explanatory content changes while technical terms remain English, and the preference is persisted.

**Acceptance Scenarios**:

1.  **Given** I am on any documentation page, **When** I look at the navbar, **Then** I see a language switcher button displaying the current language (e.g., "EN").
2.  **Given** the current language is English, **When** I click the language switcher button, **Then** the language changes to Urdu ("اردو") and the explanatory text on the page updates to Urdu.
3.  **Given** the current language is Urdu, **When** I click the language switcher button, **Then** the language changes to English ("EN") and the explanatory text on the page updates to English.
4.  **Given** I have selected a language, **When** I navigate to a different page or close and reopen the browser, **Then** my language preference is persisted.
5.  **Given** the language is switched to Urdu, **When** I view the content, **Then** technical terms (e.g., ROS 2, NVIDIA Isaac) remain in English.

---

### User Story 4 - Configurable Sidebar Navigation (Priority: P2)

As a student, I want the sidebar navigation to reflect the new course content structure, with collapsible sections and visual cues for the active page, so that I can easily navigate through the course material.

**Why this priority**: Effective navigation is critical for a good user experience on a content-heavy site, allowing users to find information quickly.

**Independent Test**: Can be fully tested by navigating through the sidebar, collapsing/expanding sections, and verifying active page highlighting and styling.

**Acceptance Scenarios**:

1.  **Given** I am on any documentation page, **When** I view the sidebar, **Then** it displays the specified structure (Introduction, Weeks 1-13, Hardware Requirements, Modules, Capstone Project).
2.  **Given** I click on a weekly section (e.g., "Weeks 1-13"), **When** I click again, **Then** the section toggles between expanded and collapsed states.
3.  **Given** I am on a specific page, **When** I view the sidebar, **Then** the active page in the sidebar is highlighted with a cyan accent.
4.  **Given** I hover over a sidebar item, **When** I move the mouse away, **Then** it displays smooth hover effects.

---

### User Story 5 - Content Formatting Standards (Priority: P2)

As a user, I want the content within the documentation pages to adhere to specific typography, component styling, and Markdown enhancements, so that it is consistently readable, well-structured, and visually appealing.

**Why this priority**: Consistent formatting improves readability and professionalism, making the course material easier to consume and understand.

**Independent Test**: Can be fully tested by reviewing various documentation pages to ensure consistent application of typography, component styles, and Markdown enhancements.

**Acceptance Scenarios**:

1.  **Given** I view any documentation page, **When** I see headings (h1), **Then** they are bold, large font, and h1 has gradient text.
2.  **Given** I view body text, **When** I inspect its styling, **Then** it is 16px, line-height 1.6, and color #e2e8f0.
3.  **Given** I view code blocks, **When** I inspect them, **Then** they have a dark background with syntax highlighting and a copy button.
4.  **Given** I see links in the content, **When** I hover over them, **Then** they are cyan (#22d3ee) and underline on hover.
5.  **Given** I view an admonition (e.g., `:::tip`), **When** I inspect it, **Then** it is rendered as an info box with a light blue background and border.
6.  **Given** I view images, **When** I inspect them, **Then** they are centered, have rounded corners, and a caption below.

### Edge Cases

- What happens if a translation for a specific content block is missing in the selected language? (Default to English)
- How does the system handle very long code examples or diagrams in responsive layouts? (Scrollable/zoomable)
- What happens if local storage is not available or corrupted for language preference? (Default to English)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST replace the entire `docs/` folder content with the specified course material hierarchy and content.
- **FR-002**: The system MUST apply custom CSS styling to match the provided color scheme, gradients, and effects in `src/css/custom.css`.
- **FR-003**: The system MUST implement a language switcher in the navbar that toggles between English (EN) and Urdu (اردو).
- **FR-004**: The system MUST dynamically switch documentation content based on the selected language, maintaining page structure and formatting.
- **FR-005**: The system MUST persist the user's language preference in browser local storage.
- **FR-006**: The system MUST configure the Docusaurus sidebar (`docusaurus.config.js`) to reflect the new documentation structure with collapsible sections.
- **FR-007**: The system MUST ensure consistent typography (headings, body text, code blocks, links) as specified in the content formatting standards.
- **FR-008**: The system MUST render specified components (info/warning boxes, images, tables) according to the formatting standards.
- **FR-009**: The system MUST support Markdown enhancements like admonitions, collapsible sections, and diagrams (Mermaid or images).
- **FR-010**: The system MUST keep technical terms (e.g., ROS 2, NVIDIA Isaac) in English when content is translated to Urdu.

### Key Entities

- **Course Material**: The entire content of the Physical AI & Humanoid Robotics course, organized into sections, weeks, modules, and hardware.
- **Language Preference**: The user's selected language (English or Urdu), persisted locally.
- **Theme Configuration**: CSS variables and styles defining the visual appearance of the site.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 13 weeks of course content, hardware, modules, and capstone sections are fully documented and accessible.
- **SC-002**: The custom CSS styling is applied consistently across all pages, matching the provided color codes, gradients, and effects.
- **SC-003**: The language toggle button is functional in the navbar, allowing seamless switching between English and Urdu, with preference persistence.
- **SC-004**: The sidebar navigation accurately reflects the course structure, with collapsible sections and active page highlighting.
- **SC-005**: All documentation pages are responsive across various devices.
- **SC-006**: There are no broken links or missing content throughout the documentation.
- **SC-007**: Code examples are included where relevant and properly highlighted.
- **SC-008**: The documentation exhibits professional, textbook-quality writing.
- **SC-009**: The visual identity of the documentation site is consistent with the homepage.
