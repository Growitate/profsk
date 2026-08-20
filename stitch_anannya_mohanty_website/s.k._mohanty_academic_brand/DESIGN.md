---
name: S.K. Mohanty Academic Brand
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1b1b1d'
  surface-container: '#1f1f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#343536'
  on-surface: '#e4e2e4'
  on-surface-variant: '#c5c6cd'
  inverse-surface: '#e4e2e4'
  inverse-on-surface: '#303032'
  outline: '#8f9097'
  outline-variant: '#44474d'
  surface-tint: '#b9c7e4'
  primary: '#b9c7e4'
  on-primary: '#233148'
  primary-container: '#0a192f'
  on-primary-container: '#74829d'
  inverse-primary: '#515f78'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#c6c6c8'
  on-tertiary: '#2f3132'
  tertiary-container: '#17191b'
  on-tertiary-container: '#808284'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b9c7e4'
  on-primary-fixed: '#0d1c32'
  on-primary-fixed-variant: '#39475f'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e2e2e4'
  tertiary-fixed-dim: '#c6c6c8'
  on-tertiary-fixed: '#1a1c1d'
  on-tertiary-fixed-variant: '#454749'
  background: '#131315'
  on-background: '#e4e2e4'
  surface-variant: '#343536'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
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
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 120px
---

## Brand & Style

The brand personality for Professor S. K. Mohanty is **Expert, Strategic, Global, and Credible**. The design system centers on a high-end editorial aesthetic that balances academic gravitas with the precision of modern international trade analysis. 

The visual style is **Minimalist-Modern with Glassmorphism accents**. It utilizes generous whitespace to signify clarity of thought and intellectual breathing room. This is not a "standard" academic site; it is a premium digital presence that positions the Professor as a global thought leader. The interface should feel structured and authoritative, using sharp grid lines occasionally softened by translucent layers that suggest depth and sophisticated data layering.

## Colors

This design system uses a **Deep Dark** color mode as its primary state to evoke a sense of professional exclusivity and modern sophistication. 

- **Primary (#0A192F):** A deep, strategic navy used for primary backgrounds and high-level containers. It signifies stability and global reach.
- **Secondary (#121212):** Charcoal Black, used for depth and contrast in sidebars, footers, or navigation elements.
- **Surface (#F5F5F7):** A warm grey used exclusively for text on dark backgrounds and high-contrast light-mode sections to prevent visual fatigue.
- **Accents:** Use a refined "Deep Blue" (adjusting the primary saturation) for highlights. For functional interactive elements (links, active states), use a subtle high-contrast tint to ensure visibility against the dark canvas.

## Typography

The typography strategy employs a "New York Times" meets "Fintech" pairing. **Playfair Display** provides the academic heritage and literary authority required for an international economist. Its high contrast and elegant serifs are used for all major headings and display titles.

**Inter** serves as the functional workhorse for body copy, ensuring that complex economic data and long-form research papers remain highly legible across all devices. 

To reinforce the "analytical/strategic" aspect of the brand, **JetBrains Mono** is introduced for labels, metadata, and micro-copy (like publication dates or figure numbers), providing a technical, data-driven feel that complements the more traditional serif.

## Layout & Spacing

The layout follows a **12-column fixed grid** on desktop, centered within the viewport. Spacing is intentionally expansive; "white space" (or in this case, "navy space") is treated as a premium design element.

- **Section Gaps:** Large 120px vertical gaps between major content blocks (e.g., Biography to Publications) to allow the user to digest information incrementally.
- **Asymmetry:** Headlines should frequently occupy the left 4 columns, with body text starting in column 5, creating a sophisticated editorial rhythm.
- **Mobile:** Transition to a 4-column grid with reduced margins (20px) and condensed vertical spacing.

## Elevation & Depth

This design system eschews traditional heavy shadows in favor of **Tonal Layering** and **Glassmorphism**.

1.  **Glass Layers:** Use a `backdrop-filter: blur(12px)` with a semi-transparent primary color (`rgba(10, 25, 47, 0.7)`) for navigation bars and floating cards. This creates a "frosted lens" effect over global trade maps or background imagery.
2.  **Stroke Elevation:** Instead of shadows, use 1px solid borders with low opacity (`rgba(245, 245, 247, 0.1)`) to define element boundaries.
3.  **Z-Axis:** Content cards should feel as though they are floating on a single plane of glass. When hovered, the border opacity increases slightly rather than the element "lifting" with a shadow.

## Shapes

The shape language is **Soft (0.25rem)**. The goal is to maintain a professional, architectural feel. 

- **Sharp Corners:** Avoid entirely sharp edges to keep the UI from feeling too "Brutalist."
- **Standard Elements:** Buttons and input fields use a subtle 4px (0.25rem) radius.
- **Featured Cards:** Use larger radii (0.75rem) for main publication features or call-to-action blocks to distinguish them from the structural grid.

## Components

### Buttons
- **Primary:** Solid Warm Grey (#F5F5F7) with Primary Navy text. No border. 4px radius. 
- **Secondary/Ghost:** 1px border of Warm Grey with transparent background. Subtle hover fill.

### Cards (Publication/Research)
- Background: A slightly lighter navy than the base background.
- Border: 1px subtle stroke.
- Layout: Top-aligned Label (JetBrains Mono), followed by a Playfair Display title, and a short Inter description.

### Input Fields
- Underline style preferred over boxed inputs to maintain the editorial look.
- Active state: Stroke color shifts from low-opacity grey to full opacity Warm Grey.

### Chips/Tags
- Used for research categories (e.g., "Macroeconomics", "WTO").
- Small JetBrains Mono text, all caps, 1px border, high padding on the x-axis.

### Image Treatment
- All imagery should have a slight dark overlay or be desaturated to maintain the premium navy aesthetic. Use high-quality architectural or abstract global connectivity photography.