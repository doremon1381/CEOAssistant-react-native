# Typography System Guide

## Overview

This project uses a unified typography system built on NativeWind (Tailwind CSS for React Native). The system ensures consistent font sizes, weights, and line heights across all screens and components.

## Typography Scale

| Token | Size | Line Height | Use Case |
|-------|------|-------------|----------|
| `micro` | 10px | 14px | Badges, counters |
| `xs` | 12px | 16px | Captions, timestamps |
| `sm` | 14px | 20px | Body secondary, labels |
| `base` | 16px | 24px | Body primary |
| `lg` | 18px | 26px | Emphasis, subheadings |
| `xl` | 20px | 28px | Section titles |
| `2xl` | 24px | 32px | Page titles |
| `3xl` | 30px | 38px | Hero/display text |

## Usage

### Option 1: TypeScript Constants (Recommended)

Import from `app/styles/typography.ts`:

```tsx
import { H1, H2, BODY, BTN } from '../styles/typography';

<Text className={H1}>Page Title</Text>
<Text className={BODY}>Body text here</Text>
<Text className={`${BTN} text-primary`}>Button</Text>
```

### Option 2: CSS Classes (Web)

Use utility classes in `global.css`:

```tsx
<Text className="text-h1">Page Title</Text>
<Text className="text-body">Body text here</Text>
```

## Available Constants

### Headings

| Constant | Classes | Description |
|----------|---------|-------------|
| `H1` | `text-2xl font-bold text-text-primary` | Page titles (24px) |
| `H2` | `text-xl font-semibold text-text-primary` | Section titles (20px) |
| `H3` | `text-lg font-semibold text-text-primary` | Subsection titles (18px) |
| `H4` | `text-base font-medium text-text-primary` | Card/item titles (16px) |

### Body Text

| Constant | Classes | Description |
|----------|---------|-------------|
| `BODY_LG` | `text-base text-text-secondary` | Primary body (16px) |
| `BODY` | `text-sm text-text-secondary` | Standard body (14px) |
| `BODY_SM` | `text-xs text-text-tertiary` | Small/secondary (12px) |

### Labels & Meta

| Constant | Classes | Description |
|----------|---------|-------------|
| `LABEL` | `text-xs font-medium uppercase tracking-wide text-text-tertiary` | Form labels |
| `CAPTION` | `text-xs text-text-muted` | Timestamps, meta |
| `MICRO` | `text-micro font-medium` | Badges (10px) |

### Buttons

| Constant | Classes | Description |
|----------|---------|-------------|
| `BTN` | `text-sm font-semibold` | Primary button (14px) |
| `BTN_SM` | `text-xs font-medium` | Small button (12px) |
| `BTN_LG` | `text-base font-semibold` | Large button (16px) |

### Special Components

| Constant | Classes | Description |
|----------|---------|-------------|
| `NAV_ITEM` | `text-sm font-medium` | Navigation items |
| `TAB_LABEL` | `text-xs font-medium` | Tab bar labels |
| `BADGE` | `text-micro font-medium` | Tag/badge text |
| `CARD_TITLE` | `text-sm font-bold text-text-primary` | Card titles |
| `CARD_SUBTITLE` | `text-xs text-text-tertiary` | Card subtitles |
| `AVATAR_SM` | `text-xs font-bold` | Small avatar (12px) |
| `AVATAR_MD` | `text-sm font-bold` | Medium avatar (14px) |
| `AVATAR_LG` | `text-xl font-bold` | Large avatar (20px) |
| `NOTIFICATION_TITLE` | `text-sm font-semibold text-text-primary` | Notification titles |
| `NOTIFICATION_BODY` | `text-xs text-text-tertiary leading-relaxed` | Notification body |

## Color Tokens

### Text Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `text-text-primary` | `#1f2937` | Headings, important text |
| `text-text-secondary` | `#4b5563` | Body text |
| `text-text-tertiary` | `#6b7280` | Captions, meta |
| `text-text-muted` | `#9ca3af` | Placeholders, disabled |
| `text-text-inverse` | `#ffffff` | On dark backgrounds |

## Best Practices

1. **Always use semantic constants** instead of raw Tailwind classes
2. **Combine with color overrides** when needed: `${H2} text-white`
3. **Don't mix approaches** - stick to TypeScript constants for React Native
4. **Use appropriate scale** - don't jump from `H1` to `BODY_SM`
5. **Maintain hierarchy** - H1 > H2 > H3 > H4 > BODY

## Migration Guide

### Before

```tsx
<Text className="text-xl font-bold text-gray-900">Title</Text>
<Text className="text-sm text-gray-500">Description</Text>
<Text className="text-[10px] font-medium">Badge</Text>
```

### After

```tsx
import { H2, BODY, BADGE } from '../styles/typography';

<Text className={H2}>Title</Text>
<Text className={BODY}>Description</Text>
<Text className={BADGE}>Badge</Text>
```

## Files Modified

- `tailwind.config.js` - Typography scale and colors
- `global.css` - CSS utility classes
- `app/styles/typography.ts` - TypeScript constants

## Accessibility Notes

- Minimum text size: 10px (badges only)
- Body text minimum: 12px
- All font sizes have appropriate line heights
- Color contrast ratios follow WCAG guidelines
