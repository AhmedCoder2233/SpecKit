# Data Model: Physical AI & Humanoid Robotics Course Documentation

## Entities

### 1. Course Material
Represents the content of the Physical AI & Humanoid Robotics course.

- **Fields**:
    - `id`: Unique identifier (derived from file path).
    - `title`: Display title of the document/section (e.g., "Introduction", "ROS 2 Overview").
    - `content`: Markdown content of the page.
    - `filePath`: Absolute path to the Markdown file (e.g., `docs/week-01-02/introduction.md`).
    - `hierarchy`: Positional information within the overall documentation structure (e.g., `['week-01-02', 'introduction']`).
    - `codeExamples`: Embedded code snippets.
    - `diagrams`: References to diagrams (Mermaid or image paths).
    - `illustrations`: References to image files.
    - `practicalExercises`: Markdown content for exercises.
    - `keyConceptsSummary`: Summaries of key ideas.
    - `furtherReadingResources`: List of external links or internal references.

- **Relationships**:
    - **Parent-Child Hierarchy**: Documents are organized in a tree-like structure (e.g., `week-01-02` is a parent of `introduction.md`).
    - **Navigation**: Linked via `docusaurus.config.js` and `sidebars.js`.

- **Validation Rules**:
    - `title`: Must be present and non-empty.
    - `content`: Markdown format, must be parsable by Docusaurus.
    - `filePath`: Must be unique and resolvable within the `docs/` directory.

### 2. Language Preference
Represents the user's chosen language for the documentation.

- **Fields**:
    - `currentLanguage`: String, either "en" (English) or "ur" (Urdu).
    - `isRTL`: Boolean, true if `currentLanguage` is "ur", false otherwise (for Right-to-Left layout).

- **Storage**:
    - Browser `localStorage` (key: `docusaurus.language` or similar).

- **State Transitions**:
    - User clicks language toggle → `currentLanguage` updates → UI re-renders with new language content.
    - Page load → `currentLanguage` loaded from `localStorage` or defaults to "en".

- **Validation Rules**:
    - `currentLanguage`: Must be one of `"en"` or `"ur"`.

### 3. Theme Configuration
Defines the visual styling of the documentation site.

- **Fields**:
    - `primaryColors`: Object containing hex codes for `Background Dark`, `Background Secondary`, `Background Tertiary`.
    - `accentColors`: Object containing hex codes for `Cyan Primary`, `Cyan Light`, `Cyan Lighter`, `Blue Primary`, `Blue Light`, `Purple Primary`, `Purple Light`, `Pink`.
    - `textColors`: Object containing hex codes for `Primary Text`, `Secondary Text`, `Tertiary Text`, `Muted Text`.
    - `borderColors`: Object containing hex codes for `Primary Border`, `Secondary Border`, `Accent Border`.
    - `gradientCombinations`: String definitions for `Hero Gradient`, `Card Gradient`, `Button Gradient`, `Text Gradient`.
    - `effects`: CSS property definitions for `Backdrop blur`, `Box shadows`, `Hover transform`, `Smooth transitions`.

- **Storage**:
    - `src/css/custom.css` (CSS variables and rules).

- **Validation Rules**:
    - All color codes must be valid hexadecimal color values.
    - Gradient definitions must be valid CSS `linear-gradient` strings.
    - Effect definitions must be valid CSS property values.
