---
name: Crimson Gallery
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#5c403d'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#906f6b'
  outline-variant: '#e5bdb9'
  surface-tint: '#bd1119'
  primary: '#b20112'
  on-primary: '#ffffff'
  primary-container: '#d62828'
  on-primary-container: '#fff1ef'
  inverse-primary: '#ffb4ab'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#575757'
  on-tertiary: '#ffffff'
  tertiary-container: '#706f6f'
  on-tertiary-container: '#f6f3f3'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ab'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#93000d'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#474746'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-xl-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-tablet: 32px
  margin-mobile: 20px
  stack-lg: 48px
  stack-md: 24px
  stack-sm: 12px
---

## Brand & Style

This design system is anchored in **Elevated Minimalism**, blending a high-end editorial aesthetic with functional professional clarity. It is designed for a sophisticated audience that values craftsmanship, intentionality, and modern luxury. The visual language evokes a sense of architectural precision and creative inspiration.

The UI relies on vast amounts of negative space to allow product imagery to breathe, mimicking the experience of walking through a high-end art gallery or a curated showroom. Interactions are purposeful and restrained, avoiding unnecessary ornamentation in favor of crisp lines and a bold, authoritative use of color.

## Colors

The palette is built on a foundation of stark, high-contrast neutrals punctuated by a singular, authoritative primary hue. 

- **Deep Premium Red (#D62828):** Used as a high-impact signature for primary actions, critical brand moments, and subtle indicators of premium status. 
- **Clean White (#FFFFFF):** The primary canvas. It serves as the background for most surfaces to maintain a clean, airy feel.
- **Dark Charcoal (#222222):** Used for typography and structural elements to provide a grounded, sophisticated weight.
- **Neutrals:** A secondary scale of light greys is used for borders and subtle surface divisions to prevent the UI from feeling "flat" while maintaining the minimal aesthetic.

## Typography

This design system utilizes a dual-typeface approach to balance character with utility. 

**Montserrat** is used for headlines and display text. Its geometric forms and varying weights provide a modern, confident tone. Large display headers should use tight tracking and bold weights to emphasize the "High-End" brand positioning.

**Inter** is the workhorse for body copy and labels. Chosen for its exceptional legibility and neutral character, it ensures that even dense product specifications remain easy to scan. Upper-case labeling with increased letter-spacing is used for metadata and small headers to add an editorial, "architectural" touch to the layout.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop to ensure a curated, consistent viewing experience regardless of ultra-wide monitor sizes. A 12-column system is used for maximum flexibility in product displays.

Generous whitespace (referred to here as "Air") is a functional requirement. Vertical spacing between sections should be aggressive to signify the premium nature of the content. On mobile, the margins tighten but the vertical "stack" remains open to maintain the sense of luxury. Containers should have wide internal padding to ensure content never feels cramped against its borders.

## Elevation & Depth

This design system uses **Ambient Shadows** and **Tonal Layers** to create a sense of organized depth without breaking the minimal aesthetic.

1.  **Surfaces:** Most UI sits on Level 0 (White). Tonal shifts to Light Grey (#F8F8F8) are used to define secondary sidebar areas or background sections.
2.  **Shadows:** Shadows are highly diffused and low-opacity (e.g., 4-8% opacity). They are not used to "lift" elements significantly, but rather to provide a soft "glow" that distinguishes floating elements like modals or dropdowns from the canvas.
3.  **Borders:** Fine, 1px lines in light grey are the primary method of separation. These are preferred over shadows for a sharper, more professional look.

## Shapes

The shape language is **Soft yet Precise**. By using a low roundedness level (4px to 12px), the design system maintains the structural integrity and "seriousness" of a professional brand while avoiding the coldness of perfectly sharp corners.

Buttons and input fields use a consistent 4px radius. Larger elements like product cards or content containers may use up to 8px or 12px (rounded-lg/xl) to feel more approachable, but never so much that they become "bubbly" or "playful."

## Components

### Buttons
Primary buttons use the Deep Premium Red with white text. They should feature a **smooth 300ms hover effect** that subtly darkens the background or adds a very slight elevation increase. Secondary buttons use a Charcoal outline or text-only style for an understated look.

### Input Fields
Fields are defined by a 1px Dark Charcoal border on focus. The default state is a light neutral border. Labels sit above the field in Inter (label-md) to ensure a clean, structured appearance.

### Product Cards
The centerpiece of the system. They feature a generous margin around the imagery. On hover, cards should exhibit a subtle "lift" using an ambient shadow or a slight scale-up effect to invite interaction.

### Chips & Tags
Used for categories (e.g., "New Arrival," "Handcrafted"). These should be minimal, using a light grey background with small, capitalized Inter text.

### Interactive Elements
All interactive elements (links, buttons, cards) must use a standardized easing function for transitions to ensure the "smooth" feel requested. Focus on micro-interactions that feel heavy and intentional rather than frantic or bouncy.