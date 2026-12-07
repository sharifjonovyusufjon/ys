import type { SxProps, Theme } from "@mui/material/styles";

export const FONT_FAMILY = [
  '"Pretendard Variable"',
  "Pretendard",
  "-apple-system",
  "BlinkMacSystemFont",
  '"Apple SD Gothic Neo"',
  '"Noto Sans KR"',
  '"Malgun Gothic"',
  "system-ui",
  "sans-serif",
].join(", ");

export const COLORS = {
  bg: "var(--bg)",
  surface: "var(--surface)",
  field: "var(--field)",
  ink: "var(--ink)",
  body: "var(--body)",
  muted: "var(--muted)",
  line: "var(--line)",
  rule: "var(--rule)",
  green: "var(--green)",
  greenSoft: "var(--green-soft)",
  accent: "var(--accent)",
  blue: "var(--blue)",
  blueSoft: "var(--blue-soft)",
  blueTrack: "var(--blue-track)",
  chip: "var(--chip)",
  inverse: "var(--inverse)",
  inverseText: "var(--inverse-text)",
  inverseHover: "var(--inverse-hover)",
  nav: "var(--nav)",
  navScrolled: "var(--nav-scrolled)",
  pill: "var(--pill)",
  portrait: "var(--portrait)",
  iconBg: "var(--icon-bg)",
  hoverSurface: "var(--hover-surface)",
  hoverLine: "var(--hover-line)",
  dot: "var(--dot)",
  shadow: "var(--shadow)",
  plate: "var(--plate)",
} as const;

export const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
export const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const NAV_HEIGHT = 64;

export const containerSx: SxProps<Theme> = {
  boxSizing: "border-box",
  width: "100%",
  maxWidth: 1120,
  mx: "auto",
  px: { xs: "20px", md: "32px" },
};

export const sectionSx: SxProps<Theme> = {
  boxSizing: "border-box",
  width: "100%",
  maxWidth: "100%",
  py: { xs: "52px", md: "76px" },
  scrollMarginTop: "84px",
  fontFamily: FONT_FAMILY,
};

export const folioSx: SxProps<Theme> = {
  display: "grid",
  gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "148px minmax(0, 1fr)" },
  columnGap: { md: "36px" },
  rowGap: { xs: "14px", md: 0 },
  alignItems: "start",
  minWidth: 0,
};

export const kickerSx: SxProps<Theme> = {
  m: 0,
  fontFamily: FONT_FAMILY,
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.14em",
  lineHeight: 1.45,
  textTransform: "uppercase",
  color: COLORS.muted,
  overflowWrap: "anywhere",
};

export const textLinkSx: SxProps<Theme> = {
  display: "inline-block",
  fontFamily: FONT_FAMILY,
  fontSize: "15px",
  fontWeight: 600,
  letterSpacing: "-0.02em",
  color: COLORS.ink,
  borderBottom: `1px solid ${COLORS.ink}`,
  lineHeight: 1.35,
  "&:hover": { color: COLORS.accent, borderBottomColor: COLORS.accent },
};

export const panelSx: SxProps<Theme> = {
  borderRadius: 0,
  border: `1px solid ${COLORS.line}`,
  backgroundColor: COLORS.surface,
};

export const fieldBaseSx: SxProps<Theme> = {
  width: "100%",
  height: 46,
  px: "14px",
  borderRadius: 0,
  border: `1px solid ${COLORS.line}`,
  backgroundColor: COLORS.field,
  color: COLORS.ink,
  fontFamily: FONT_FAMILY,
  fontSize: "15px",
  outline: "none",
};

export const pillButtonSx: SxProps<Theme> = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  height: 46,
  px: "18px",
  borderRadius: 0,
  border: 0,
  backgroundColor: COLORS.inverse,
  color: COLORS.inverseText,
  fontFamily: FONT_FAMILY,
  fontSize: "15px",
  fontWeight: 650,
  cursor: "pointer",
};
