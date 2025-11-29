# API Contract: Translation Data Structure

## Overview
This document defines the expected JSON structure for translation files used by the Docusaurus site to support language switching between English and Urdu. These files will hold all translatable strings for documentation pages and UI elements.

## Structure
Translation files will be JSON objects where keys represent unique identifiers for text strings, and values are the translated strings.

### Root Structure
```json
{
  "common": {
    "languageSwitcherLabel": "Language",
    "englishLabel": "English",
    "urduLabel": "Urdu",
    "courseTitle": "Physical AI & Humanoid Robotics"
  },
  "docs": {
    "intro": {
      "overviewTitle": "Course Overview",
      "focusTheme": "Focus and Theme",
      "goal": "Goal: Bridging digital brain and physical body",
      "whyMatters": "Why Physical AI matters"
    },
    "week0102": {
      "introductionTitle": "Introduction to Physical AI"
    }
    // ... other documentation specific keys
  },
  "navbar": {
    "home": "Home",
    "docs": "Docs"
  }
  // ... other UI areas
}
```

### Key Naming Convention
- Keys should be camelCase and descriptive, indicating their context and purpose.
- Nesting can be used to group related translations (e.g., `docs.intro.overviewTitle`).

### Content Types
- **Explanatory Text**: All narrative content, descriptions, and UI labels that are not technical terms should be translatable.
- **Technical Terms**: As per `FEATURE_SPEC`, technical terms (e.g., "ROS 2", "NVIDIA Isaac", "Docusaurus") MUST remain in English, even in Urdu translations. These terms should ideally not be part of the translation files, or if they are, their value should remain English.

### File Naming Convention
- Translation files should be named using their language code (e.g., `en.json`, `ur.json`).
- These files will likely reside in a `i18n` directory, e.g., `my-website/i18n/en.json`, `my-website/i18n/ur.json`.

### Handling Missing Translations
- If a key is requested for a specific language but is missing from that language's JSON file, the system should fall back to the default language (English) as per the `FEATURE_SPEC`'s edge case handling.

### Example `en.json` Snippet
```json
{
  "common": {
    "languageSwitcherLabel": "Language",
    "englishLabel": "English",
    "urduLabel": "Urdu",
    "courseTitle": "Physical AI & Humanoid Robotics"
  },
  "docs": {
    "intro": {
      "overviewTitle": "Course Overview",
      "focusTheme": "Focus and Theme",
      "goal": "Goal: Bridging digital brain and physical body",
      "whyMatters": "Why Physical AI matters"
    }
  }
}
```

### Example `ur.json` Snippet
```json
{
  "common": {
    "languageSwitcherLabel": "زبان",
    "englishLabel": "انگریزی",
    "urduLabel": "اردو",
    "courseTitle": "فزیکل اے آئی اور ہیومنائیڈ روبوٹکس"
  },
  "docs": {
    "intro": {
      "overviewTitle": "کورس کا جائزہ",
      "focusTheme": "مرکزی خیال اور موضوع",
      "goal": "مقصد: ڈیجیٹل دماغ اور جسمانی ڈھانچے کو جوڑنا",
      "whyMatters": "فزیکل اے آئی کیوں اہم ہے"
    }
  }
}
```
