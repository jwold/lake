# Lake Design System

## Color Palette

### Background Colors
```
Black (Primary BG): #000000
Deep Black (Alt BG): #0A0A0A
Warm Black: #171717
Card Gray: #262626
```

### Text Colors
```
White (Primary Text): #F5F5F5
Light Gray (Secondary Text): #A3A3A3
Pure White (Accent): #FFFFFF
```

### Border Colors
```
Border Gray: #262626
Border Light: rgba(255, 255, 255, 0.06)
```

## Typography

### Font Family
**Primary Font:** Inter (Google Fonts)
**Fallback Stack:** -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

### Type Scale

**Display (Hero H1)**
- Size: 56px (3.5rem) desktop, 48px (3rem) mobile
- Weight: 700 (Bold)
- Line Height: 1.2
- Letter Spacing: -0.02em
- Color: #FFFFFF

**Heading 1 (H1)**
- Size: 40px (2.5rem)
- Weight: 700 (Bold)
- Line Height: 1.2
- Letter Spacing: -0.02em
- Color: #F5F5F5

**Heading 2 (H2)**
- Size: 32px (2rem)
- Weight: 600 (Semibold)
- Line Height: 1.2
- Letter Spacing: -0.01em
- Color: #F5F5F5

**Heading 3 (H3)**
- Size: 24px (1.5rem)
- Weight: 600 (Semibold)
- Line Height: 1.2
- Color: #F5F5F5

**Heading 4 (H4)**
- Size: 20px (1.25rem)
- Weight: 600 (Semibold)
- Line Height: 1.2
- Color: #F5F5F5

**Body Large**
- Size: 22px (1.375rem) - Used for hero description
- Weight: 400 (Regular)
- Line Height: 1.6
- Color: rgba(255, 255, 255, 0.9)

**Body Regular**
- Size: 16px (1rem)
- Weight: 400 (Regular)
- Line Height: 1.6
- Color: #F5F5F5

**Body Small**
- Size: 14px (0.875rem)
- Weight: 400 (Regular)
- Line Height: 1.5
- Color: #A3A3A3

**Caption**
- Size: 12px (0.75rem)
- Weight: 500 (Medium)
- Line Height: 1.4
- Color: #A3A3A3

## Spacing System

**Scale:**
- xs: 8px (0.5rem)
- sm: 16px (1rem)
- md: 24px (1.5rem)
- lg: 32px (2rem)
- xl: 48px (3rem)
- 2xl: 64px (4rem)

**Common Uses:**
- Section padding (desktop): 64px vertical
- Section padding (mobile): 32px vertical
- Card padding: 24px
- Container max-width: 1200px
- Container horizontal padding: 24px

## Border Radius

- Small (buttons, inputs, badges): 8px
- Medium (cards): 12px
- Large (cards, sections): 16px

## Shadows

**Soft white glows for cards:**
- Small: 0 1px 3px rgba(255, 255, 255, 0.03), 0 1px 2px rgba(255, 255, 255, 0.02)
- Medium: 0 4px 6px -1px rgba(255, 255, 255, 0.05), 0 2px 4px -1px rgba(255, 255, 255, 0.03)
- Large (hover): 0 10px 30px -3px rgba(255, 255, 255, 0.08), 0 4px 6px -2px rgba(255, 255, 255, 0.05)

## Components

### Primary Button
```
Background: #FFFFFF
Text Color: #000000
Padding: 12px 24px (vertical × horizontal)
Border Radius: 8px
Font Size: 14px
Font Weight: 600
Border: 2px solid #FFFFFF

Hover State:
- Background: #F5F5F5
- Transform: translateY(-2px)
- Shadow: Large
```

### Secondary Button
```
Background: transparent
Text Color: #FFFFFF
Padding: 12px 24px
Border Radius: 8px
Font Size: 14px
Font Weight: 600
Border: 2px solid #FFFFFF

Hover State:
- Background: #FFFFFF
- Text Color: #000000
- Transform: translateY(-2px)
```

### Card (Featured Feed)
```
Background: #262626
Border: 1px solid #262626
Border Radius: 12px
Padding: 24px

Hover State:
- Transform: translateY(-4px)
- Border Color: #FFFFFF
- Shadow: 0 10px 30px -3px rgba(255, 255, 255, 0.08)
```

### Card (Category)
```
Background: #262626
Border: 1px solid #262626
Border Radius: 12px
Padding: 24px

Hover State:
- Transform: translateY(-4px)
- Border Color: #FFFFFF
```

### Input Field
```
Background: #0A0A0A
Border: 2px solid #262626
Border Radius: 8px
Padding: 16px 24px
Text Color: #FFFFFF
Font Size: 16px

Focus State:
- Border Color: #FFFFFF
- Ring: 0 0 0 4px rgba(255, 255, 255, 0.1)
```

### Checkbox (Bits UI)
```
Size: 18px × 18px
Border: 1px solid #FFFFFF
Border Radius: 3px
Background: transparent

Checked State:
- Background: #FFFFFF
- Checkmark Color: #000000 (black checkmark on white bg)
```

### Badge/Tag
```
Background: #0A0A0A
Text Color: #A3A3A3
Padding: 2px 12px
Border Radius: 12px (full pill)
Font Size: 12px
Font Weight: 600
```

### Selection Summary
```
Background: #0A0A0A
Border Radius: 8px
Padding: 8px 16px
Text Color: #A3A3A3

Selected Count:
- Color: #FFFFFF
- Size: 18px
- Weight: 700
```

## Layout Structure

### Header
```
Height: 73px
Background: rgba(0, 0, 0, 0.95) with backdrop-blur
Border Bottom: 1px solid #262626
Position: Sticky top
Z-index: 100

Logo:
- Size: 24px
- Weight: 700
- Color: #FFFFFF

Nav Links:
- Size: 16px
- Weight: 500
- Color: #F5F5F5
- Spacing: 32px gap
```

### Hero Section
```
Background: #000000
Padding: 96px 24px (desktop)
Text Align: center
Border Bottom: 1px solid #262626

Heading: Display size (56px)
Description: Body Large (22px)
Search Input: Max-width 600px
```

### Featured Feeds Grid
```
Grid Columns: 4 (desktop), 2 (tablet), 1 (mobile)
Gap: 32px
Container Max-width: 1200px
Section Padding: 64px vertical
```

### Categories Grid
```
Grid Columns: 3 (desktop), 2 (tablet), 1 (mobile)
Gap: 24px
Container Max-width: 1200px
Section Padding: 64px vertical
```

### Feeds Page - Sidebar
```
Width: 320px (280px + padding)
Position: Sticky
Top: 73px (below header)
Height: calc(100vh - 73px)
Overflow-y: auto
Border Right: 1px solid #262626
Padding: 24px
Background: #000000
```

### Feeds Page - Main Content
```
Flex: 1
Padding: 48px (desktop), 32px (mobile)
Max-width: None (flexible)
```

### Preview Panel
```
Grid Columns: 3 (desktop), 2 (tablet), 1 (mobile)
Gap: 24px
Min-height: 300px
```

### Footer
```
Background: #0A0A0A
Border Top: 1px solid #262626
Padding: 48px 24px
Margin Top: 64px

Grid Columns: 3 (desktop), 1 (mobile)
Gap: 32px
```

## Responsive Breakpoints

```
Mobile: < 768px
Tablet: 768px - 1023px
Desktop: ≥ 1024px
Wide Desktop: ≥ 1200px
```

## Animation & Transitions

### Default Transition
```
Duration: 0.2s
Easing: ease
Properties: all
```

### Hover Transitions
```
Cards: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)
Buttons: all 0.25s cubic-bezier(0.4, 0, 0.2, 1)
```

### Transform Values
```
Card Hover: translateY(-4px)
Button Hover: translateY(-2px)
```

## Icon System

**People Icon (Subscriber Count):**
- Character: 👥
- Size: Matches text (12px for badges)

**Arrow (View All Link):**
- Character: →
- Size: Matches text

**Expand/Collapse:**
- Expanded: ▼
- Collapsed: ▶
- Size: 12px

## States

### Interactive Elements

**Default → Hover → Active → Focus**

Cards:
- Default: Border #262626
- Hover: Border #FFFFFF, translateY(-4px), shadow
- Active: Same as hover
- Focus: Ring 0 0 0 4px rgba(255, 255, 255, 0.1)

Buttons:
- Default: As defined in component
- Hover: Background shift, translateY(-2px)
- Active: Scale(0.98)
- Focus: Ring 0 0 0 4px rgba(255, 255, 255, 0.1)

Links:
- Default: Color #F5F5F5
- Hover: Color #FFFFFF, underline
- Active: Same as hover
- Visited: Same as default (no change)

## Design Principles

1. **Monochromatic Simplicity:** Pure black and white with grayscale in between
2. **Generous Spacing:** Use of white space to create breathing room
3. **Subtle Elevation:** White glows instead of dark shadows
4. **Minimal Motion:** Subtle transforms on hover (-4px lift)
5. **Typography Hierarchy:** Clear size and weight differentiation
6. **Border Focus:** Borders change to white on interaction
7. **Accessibility:** High contrast (black/white), focus states, semantic HTML

## Figma-Specific Notes

### Auto Layout Settings
- Horizontal Padding: 24px
- Vertical Padding: 24px
- Item Spacing: 16px (cards), 8px (text elements)

### Component Variants
Create variants for:
- Button (Primary/Secondary)
- Card (Default/Hover)
- Badge (Regular/Count)
- Input (Default/Focus/Error)
- Checkbox (Unchecked/Checked/Indeterminate)

### Typography Styles to Create
1. Display/Hero
2. H1, H2, H3, H4
3. Body Large, Body, Body Small
4. Caption
5. Button Text
6. Link Text

### Color Styles to Create
1. BG/Primary (#000000)
2. BG/Alt (#0A0A0A)
3. BG/Warm (#171717)
4. BG/Card (#262626)
5. Text/Primary (#F5F5F5)
6. Text/Secondary (#A3A3A3)
7. Text/Accent (#FFFFFF)
8. Border/Default (#262626)

### Effect Styles to Create
1. Shadow/Small (white glow)
2. Shadow/Medium (white glow)
3. Shadow/Large (white glow)
4. Card Hover (transform + shadow)

## Component Hierarchy

```
Page
└── Container (max-width: 1200px, padding: 24px)
    ├── Section (padding-y: 64px)
    │   ├── Section Header
    │   │   ├── H2 (32px, semibold)
    │   │   └── Description (16px, light gray)
    │   └── Grid/Content
    │       └── Cards
    └── Section
```

## Accessibility Requirements

- Minimum touch target: 44px × 44px
- Color contrast: 15:1 (white on black)
- Focus indicators: 4px ring with 0.1 opacity white
- Semantic HTML: Use proper heading hierarchy
- ARIA labels: For icon-only buttons
- Keyboard navigation: All interactive elements tabbable
