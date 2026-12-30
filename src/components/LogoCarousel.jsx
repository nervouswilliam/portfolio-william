import React from "react";
import { Box, Typography } from "@mui/material";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { SiKnime, SiMysql, SiN8N, SiOpenai, SiPandas, SiPython, SiScikitlearn } from "react-icons/si";

// The icon library has no Power BI mark, so it is drawn here.
const PowerBi = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <rect x="13.5" y="2" width="7" height="20" rx="1.5" fill="#f2c811" />
    <rect x="8" y="7" width="7" height="15" rx="1.5" fill="#e8b10e" />
    <rect x="2.5" y="12" width="7" height="10" rx="1.5" fill="#f7d94c" />
  </svg>
);

// `img` entries use a file in public/, `Icon` entries are drawn in the brand colour
// (lightened where the original would disappear on the dark background).
const TOOLS = [
  { name: "Power BI", Icon: PowerBi },
  { name: "Excel", Icon: PiMicrosoftExcelLogoFill, color: "#33c481" },
  { name: "Python", Icon: SiPython, color: "#5a9fd4" },
  { name: "pandas", Icon: SiPandas, color: "#ffffff" },
  { name: "scikit-learn", Icon: SiScikitlearn, color: "#f7931e" },
  { name: "KNIME", Icon: SiKnime, color: "#ffd800" },
  { name: "MySQL", Icon: SiMysql, color: "#6fb3d9" },
  { name: "PostgreSQL", img: "/tech stack logo/Postgresql.png" },
  { name: "OracleDB", img: "/tech stack logo/oracledb.png" },
  { name: "n8n", Icon: SiN8N, color: "#ea4b71" },
  { name: "OpenAI", Icon: SiOpenai, color: "#ffffff" },
  { name: "Spring Boot", img: "/tech stack logo/spring-boot.webp" },
  { name: "React", img: "/tech stack logo/React-icon.png" },
  { name: "Node.js", img: "/tech stack logo/nodejs.svg" },
  { name: "Supabase", img: "/tech stack logo/supabase.png" },
];

const logo = { width: 46, height: 46, objectFit: "contain", filter: "drop-shadow(0 0 6px rgba(100, 255, 218, 0.4))" };

function Tool({ name, img, Icon, color, copy }) {
  return (
    <Box component="li" className={copy ? "copy" : undefined} aria-hidden={copy || undefined} sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1, width: 104, flexShrink: 0 }}>
      {img
        ? <Box component="img" src={img} alt="" sx={logo} />
        : <Box component={Icon} sx={{ ...logo, color }} />}
      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{name}</Typography>
    </Box>
  );
}

// An endless strip: the list is rendered twice and slides by exactly one copy, then repeats.
export default function LogoCarousel() {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 900,
        overflow: "hidden",
        py: 1,
        maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        "&:hover ul, &:active ul": { animationPlayState: "paused" },
        "@media (prefers-reduced-motion: reduce)": { maskImage: "none" },
      }}
    >
      <Box
        component="ul"
        aria-label="Tools and technologies"
        sx={{
          display: "flex",
          width: "max-content",
          m: 0,
          p: 0,
          listStyle: "none",
          animation: "logo-slide 40s linear infinite",
          "@keyframes logo-slide": { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
          // Visitors who ask for less motion get a still, wrapped list.
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
            width: "auto",
            flexWrap: "wrap",
            justifyContent: "center",
            rowGap: 3,
            "& .copy": { display: "none" },
          },
        }}
      >
        {TOOLS.map((tool) => <Tool key={tool.name} {...tool} />)}
        {TOOLS.map((tool) => <Tool key={`${tool.name}-copy`} {...tool} copy />)}
      </Box>
    </Box>
  );
}
