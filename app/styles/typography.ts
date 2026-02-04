/**
 * Typography System for CEO Assistant
 * ====================================
 * Unified typography classes following Material Design & iOS HIG guidelines.
 * Use these semantic classes instead of raw Tailwind text classes.
 *
 * SCALE REFERENCE:
 * - micro: 10px  → badges, counters
 * - xs:    12px  → captions, timestamps
 * - sm:    14px  → body secondary, labels
 * - base:  16px  → body primary
 * - lg:    18px  → emphasis, subheadings
 * - xl:    20px  → section titles
 * - 2xl:   24px  → page titles
 * - 3xl:   30px  → hero/display text
 */

// ============================================
// HEADINGS
// ============================================

/** Page title - largest heading (24px bold) */
export const H1 = "text-2xl font-bold text-text-primary";

/** Section title (20px semibold) */
export const H2 = "text-xl font-semibold text-text-primary";

/** Subsection title (18px semibold) */
export const H3 = "text-lg font-semibold text-text-primary";

/** Card/item title (16px medium) */
export const H4 = "text-base font-medium text-text-primary";

// ============================================
// BODY TEXT
// ============================================

/** Primary body text (16px normal) */
export const BODY_LG = "text-base text-text-secondary";

/** Standard body text (14px normal) */
export const BODY = "text-sm text-text-secondary";

/** Small body/secondary text (12px normal) */
export const BODY_SM = "text-xs text-text-tertiary";

// ============================================
// LABELS & META
// ============================================

/** Form labels, field titles (12px medium uppercase) */
export const LABEL = "text-xs font-medium uppercase tracking-wide text-text-tertiary";

/** Captions, timestamps, meta info (12px normal) */
export const CAPTION = "text-xs text-text-muted";

/** Micro text for badges, counters (10px medium) */
export const MICRO = "text-micro font-medium";

// ============================================
// BUTTONS & INTERACTIVE
// ============================================

/** Primary button text (14px semibold) */
export const BTN = "text-sm font-semibold";

/** Small button/link text (12px medium) */
export const BTN_SM = "text-xs font-medium";

/** Large button text (16px semibold) */
export const BTN_LG = "text-base font-semibold";

// ============================================
// SPECIAL VARIANTS
// ============================================

/** Navigation/menu item (14px medium) */
export const NAV_ITEM = "text-sm font-medium";

/** Tab bar label (12px medium) */
export const TAB_LABEL = "text-xs font-medium";

/** Badge/tag text (10px medium) */
export const BADGE = "text-micro font-medium";

/** Notification title (14px semibold) */
export const NOTIFICATION_TITLE = "text-sm font-semibold text-text-primary";

/** Notification body (12px normal) */
export const NOTIFICATION_BODY = "text-xs text-text-tertiary leading-relaxed";

/** Card title (14px bold) */
export const CARD_TITLE = "text-sm font-bold text-text-primary";

/** Card subtitle (12px normal) */
export const CARD_SUBTITLE = "text-xs text-text-tertiary";

/** Avatar initials - small (12px bold) */
export const AVATAR_SM = "text-xs font-bold";

/** Avatar initials - medium (14px bold) */
export const AVATAR_MD = "text-sm font-bold";

/** Avatar initials - large (20px bold) */
export const AVATAR_LG = "text-xl font-bold";

// ============================================
// COLOR VARIANTS (append to base classes)
// ============================================

export const TEXT_PRIMARY = "text-text-primary";
export const TEXT_SECONDARY = "text-text-secondary";
export const TEXT_TERTIARY = "text-text-tertiary";
export const TEXT_MUTED = "text-text-muted";
export const TEXT_INVERSE = "text-text-inverse";
export const TEXT_WHITE = "text-white";
export const TEXT_ERROR = "text-destructive";
export const TEXT_LINK = "text-secondary";

// ============================================
// TYPOGRAPHY STYLE MAP (for programmatic use)
// ============================================

export const Typography = {
  // Headings
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,

  // Body
  bodyLg: BODY_LG,
  body: BODY,
  bodySm: BODY_SM,

  // Labels & Meta
  label: LABEL,
  caption: CAPTION,
  micro: MICRO,

  // Buttons
  btn: BTN,
  btnSm: BTN_SM,
  btnLg: BTN_LG,

  // Special
  navItem: NAV_ITEM,
  tabLabel: TAB_LABEL,
  badge: BADGE,
  notificationTitle: NOTIFICATION_TITLE,
  notificationBody: NOTIFICATION_BODY,
  cardTitle: CARD_TITLE,
  cardSubtitle: CARD_SUBTITLE,
  avatarSm: AVATAR_SM,
  avatarMd: AVATAR_MD,
  avatarLg: AVATAR_LG,
} as const;

export default Typography;
