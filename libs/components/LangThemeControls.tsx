import { Box, IconButton } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useI18n } from "@/libs/locale";
import { useThemeMode } from "@/libs/theme-mode";
import { LOCALES } from "@/libs/types";
import { COLORS, FONT_FAMILY } from "@/libs/ui";

const LangThemeControls = () => {
  const { locale, setLocale, m } = useI18n();
  const { mode, toggle } = useThemeMode();

  return (
    <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "2px" }}>
      <Box role="group" aria-label="Language" sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
        {LOCALES.map((code) => {
          const active = locale === code;
          return (
            <Box
              key={code}
              component="button"
              type="button"
              onClick={() => setLocale(code)}
              aria-pressed={active}
              sx={{
                height: 32,
                px: "7px",
                border: 0,
                borderRadius: 0,
                cursor: "pointer",
                backgroundColor: "transparent",
                color: active ? COLORS.ink : COLORS.muted,
                borderBottom: active ? `1px solid ${COLORS.accent}` : "1px solid transparent",
                fontFamily: FONT_FAMILY,
                fontSize: "11px",
                fontWeight: 650,
                letterSpacing: "0.06em",
              }}
            >
              {code.toUpperCase()}
            </Box>
          );
        })}
      </Box>
      <IconButton
        aria-label={mode === "dark" ? m.themeLight : m.themeDark}
        onClick={toggle}
        sx={{ width: 32, height: 32, color: COLORS.ink }}
      >
        {mode === "dark" ? <LightModeOutlinedIcon sx={{ fontSize: 16 }} /> : <DarkModeOutlinedIcon sx={{ fontSize: 16 }} />}
      </IconButton>
    </Box>
  );
};

export default LangThemeControls;
