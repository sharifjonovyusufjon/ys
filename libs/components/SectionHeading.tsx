import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { COLORS, FONT_FAMILY } from "@/libs/ui";

interface SectionHeadingProps {
  id?: string;
  index?: string;
  title: string;
  sx?: SxProps<Theme>;
}

const SectionHeading = ({ id, title, sx }: SectionHeadingProps) => (
  <Box sx={sx}>
    <Typography
      id={id}
      component="h1"
      sx={{
        m: 0,
        pb: "16px",
        borderBottom: `1px solid ${COLORS.rule}`,
        fontFamily: FONT_FAMILY,
        fontSize: { xs: "40px", md: "64px" },
        fontWeight: 560,
        letterSpacing: "-0.05em",
        lineHeight: 1.05,
        color: COLORS.ink,
        wordBreak: "keep-all",
        overflowWrap: "break-word",
      }}
    >
      {title}
    </Typography>
  </Box>
);

export default SectionHeading;
