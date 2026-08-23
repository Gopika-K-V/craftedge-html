---
name: Technical Precision System
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#45464e'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#75777f'
  outline-variant: '#c5c6cf'
  surface-tint: '#4f5d85'
  primary: '#041539'
  on-primary: '#ffffff'
  primary-container: '#1b2a4e'
  on-primary-container: '#8392bc'
  inverse-primary: '#b7c6f2'
  secondary: '#565f6b'
  on-secondary: '#ffffff'
  secondary-container: '#d7e0ee'
  on-secondary-container: '#5a636f'
  tertiary: '#13171c'
  on-tertiary: '#ffffff'
  tertiary-container: '#272c31'
  on-tertiary-container: '#8f9399'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b7c6f2'
  on-primary-fixed: '#091a3d'
  on-primary-fixed-variant: '#37466b'
  secondary-fixed: '#dae3f1'
  secondary-fixed-dim: '#bec7d5'
  on-secondary-fixed: '#131c26'
  on-secondary-fixed-variant: '#3f4753'
  tertiary-fixed: '#dfe3e9'
  tertiary-fixed-dim: '#c3c7cd'
  on-tertiary-fixed: '#171c20'
  on-tertiary-fixed-variant: '#43474c'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  headline-display:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-padding: 80px
---

## Brand & Style

The design system for Craftedge Technical Service LLC is built on the pillars of **Precision, Engineering Excellence, and Professional Trust**. It targets high-value corporate clients and government entities in the GCC region who demand reliability and technical mastery.

The visual style is **Corporate / Modern** with a lean toward **Architectural Minimalism**. It utilizes sharp geometries to reflect the "edge" in the brand name, combined with a sophisticated use of whitespace to convey premium positioning. Every interface element is designed to feel intentional and structural, avoiding unnecessary ornamentation in favor of clarity and functional hierarchy.

## Colors

The palette is derived directly from the core technical identity of the brand. 

- **Primary (Midnight Navy):** Extracted from the logo's phoenix and gear, this color represents stability, authority, and depth. Use this for primary actions, headers, and key branding moments.
- **Secondary (Steel Gray):** A mid-tone gray that provides a professional bridge between the deep navy and the background. Ideal for secondary text and supportive UI elements.
- **Tertiary (Silver Mist):** A light metallic gray used for borders, dividers, and disabled states, mimicking the precision of machined parts.
- **Neutral (Architectural White):** A cool-toned off-white that maintains a sterile, high-end technical feel across large surface areas.

## Typography

Typography balances the geometric strength of **Montserrat** for headlines with the utilitarian clarity of **Inter** for body content. 

Headlines should utilize slightly tighter letter-spacing to feel impactful and "engineered." Body text prioritizes legibility with generous line heights. Labels often utilize uppercase styling with increased letter spacing to mimic technical blueprints and architectural specifications.

## Layout & Spacing

The system employs a **Fixed Grid** model for desktop to ensure a controlled, premium reading experience, transitioning to a fluid model for mobile devices.

- **Grid:** A 12-column grid system with 24px gutters.
- **Rhythm:** An 8px base unit governs all padding and margin decisions. 
- **Hierarchy:** Generous section padding (80px+) is used to separate distinct service offerings, preventing the interface from feeling cluttered or "low-end."
- **Alignment:** Strict adherence to left-alignment for text blocks to maintain a sense of order and professional discipline.

## Elevation & Depth

To maintain a "High-End Technical" feel, the system avoids heavy, muddy shadows. Instead, it uses:

- **Low-Contrast Outlines:** Primary containers use 1px solid borders in Tertiary Gray (`#D1D5DB`) to define space without adding visual weight.
- **Micro-Shadows:** When depth is required (e.g., on a hovered card), use a single, highly-diffused shadow: `0 4px 20px rgba(27, 42, 78, 0.08)`. The shadow color is tinted with the primary navy to maintain palette harmony.
- **Tonal Layering:** Use the Neutral background (`#F9FAFB`) for the page, and pure white (`#FFFFFF`) for elevated cards or modular components to create subtle, sophisticated separation.

## Shapes

The design system utilizes **Sharp Corners (0px)** for all primary UI components, including buttons, input fields, and card containers. This decision reinforces the "Craftedge" brand name and communicates precision, technical accuracy, and a serious architectural tone. 

The only exception is for nested icons or circular imagery avatars where a 100% radius (pill/circle) may be used to provide a focal point against the dominant linear geometry.

## Components

### Buttons
- **Primary:** Solid Primary Navy background, white text, sharp corners. High-contrast hover state (slight lighten or dark silver).
- **Secondary:** Transparent background with a 1px Primary Navy border.
- **Tertiary:** Text-only with an underline or chevron icon for directional cues.

### Input Fields
- Sharp 1px borders using Tertiary Gray. 
- Labels positioned above the field in `label-md` style.
- Focus state: Border shifts to Primary Navy with no outer glow.

### Cards & Containers
- White background with a 1px border (`#D1D5DB`).
- No shadows in default state; subtle micro-shadow on hover.
- Imagery inside cards should be edge-to-edge to emphasize the sharp corner geometry.

### Progress & Technical Indicators
- Use thin, 2px horizontal lines for progress or dividers. 
- Data visualizations should use the Primary Navy and Secondary Gray to maintain a monochromatic, professional look.

### Imagery
- Use high-resolution photography featuring macro shots of technical components, clean architecture, or professional engineering teams.
- Apply a subtle desaturation or cool-toned overlay to align photography with the brand color palette.