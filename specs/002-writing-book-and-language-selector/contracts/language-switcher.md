# API Contract: Language Switcher Component

## Overview
This document defines the interface and expected behavior of the `LanguageSwitcher` React component, which will be integrated into the Docusaurus navbar.

## Component: `LanguageSwitcher`

### Location
`src/components/LanguageSwitcher/index.js` (or similar, depending on Docusaurus swizzling output).

### Props (Inputs)
- `currentLanguage`: `string`
  - **Description**: The currently active language code (e.g., "en", "ur").
  - **Required**: Yes.
  - **Default**: "en".
- `onLanguageChange`: `function(newLanguage: string)`
  - **Description**: Callback function to be invoked when the user selects a new language. It receives the new language code as an argument.
  - **Required**: Yes.
- `languages`: `Array<{ code: string, label: string, isRTL?: boolean }>`
  - **Description**: An array of supported language objects, each containing a `code` (e.g., "en"), a `label` (e.g., "EN", "اردو"), and an optional `isRTL` flag.
  - **Required**: Yes.
  - **Default**: `[{ code: 'en', label: 'EN' }, { code: 'ur', label: 'اردو', isRTL: true }]`

### Internal State
- The component will manage its own visual state (e.g., dropdown open/closed, hover states for buttons).

### Behavior
1.  **Display**: Renders a button or a set of buttons/dropdown items allowing the user to select between defined `languages`.
2.  **Current Language Indication**: Clearly indicates the `currentLanguage`.
3.  **Language Change**: When a user clicks on a different language option:
    - It calls the `onLanguageChange` prop with the `code` of the newly selected language.
    - It does not directly modify the global language state; it delegates this responsibility to its parent (e.g., a Docusaurus layout component that manages i18n).
4.  **Styling**: Adheres to the specified custom CSS styling, including gradient backgrounds on hover, smooth transitions, and clear labels/icons.

### Events (Outputs)
- `onLanguageChange(newLanguage: string)`: Emitted when the user requests a language switch.

### Example Usage (Conceptual)

```jsx
<LanguageSwitcher
  currentLanguage="en"
  onLanguageChange={(lang) => console.log(`Switching to ${lang}`)}
  languages={[
    { code: 'en', label: 'EN' },
    { code: 'ur', label: 'اردو', isRTL: true }
  ]}
/>
```

