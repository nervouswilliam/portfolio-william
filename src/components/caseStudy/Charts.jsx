import React from "react";
import { Box, Tooltip, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

// Small dependency-free charts for case study pages. Colour carries state only
// (over a limit or not), and every state is also written out in text.
const COLOR = { series: "#257de0", critical: "#dc3c3d", warning: "#fbb315", neutral: "#c9ced6" };

const fmt = (v, unit = "") => `${v.toLocaleString("en-US", { maximumFractionDigits: 4 })}${unit}`;

function Legend({ items }) {
  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 1 }}>
      {items.map((it) => (
        <Box key={it.label} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box sx={{ width: 10, height: 10, borderRadius: "2px", bgcolor: it.color }} />
          <Typography variant="caption" color="text.secondary">{it.label}</Typography>
        </Box>
      ))}
    </Box>
  );
}

// Horizontal bars from a shared zero baseline; negative values run to the left.
// An optional dashed line marks a required minimum or a limit.
function Bars({ unit, data = [], reference, overLabel }) {
  const { t } = useTranslation();
  const all = [0, ...data.map((d) => d.value), ...(reference ? [reference.value] : [])];
  const min = Math.min(...all);
  // Leave room past the largest value so a reference line never sits on the edge.
  const max = Math.max(...all) * 1.08;
  const span = max - min || 1;
  const pos = (v) => ((v - min) / span) * 100;
  const zero = pos(0);
  const hasOver = data.some((d) => d.over);
  const hasOk = data.some((d) => !d.over);

  return (
    <Box>
      {hasOver && (
        <Legend
          items={[
            ...(hasOk ? [{ label: t("caseStudy.within"), color: COLOR.series }] : []),
            { label: overLabel, color: COLOR.critical },
          ]}
        />
      )}
      {data.map((d) => (
        <Box key={d.label} sx={{ mb: 1.25 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
            <Typography variant="body2" color="text.secondary">{d.label}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{fmt(d.value, unit)}</Typography>
          </Box>
          <Tooltip title={`${d.label}: ${fmt(d.value, unit)}${d.over ? ` (${overLabel})` : ""}`} followCursor>
            <Box sx={{ position: "relative", height: 22 }}>
              <Box sx={{ position: "absolute", left: `${zero}%`, top: 0, bottom: 0, width: "1px", bgcolor: "#b8bec7" }} />
              <Box
                sx={{
                  position: "absolute",
                  top: 4,
                  height: 14,
                  left: `${Math.min(zero, pos(d.value))}%`,
                  width: `${Math.abs(pos(d.value) - zero)}%`,
                  bgcolor: d.over ? COLOR.critical : COLOR.series,
                  borderRadius: d.value < 0 ? "4px 0 0 4px" : "0 4px 4px 0",
                }}
              />
              {reference && (
                <Box sx={{ position: "absolute", left: `${pos(reference.value)}%`, top: -2, bottom: -2, borderLeft: "1.5px dashed #555", transform: "translateX(-1px)" }} />
              )}
            </Box>
          </Tooltip>
        </Box>
      ))}
      {reference && (
        <Typography variant="caption" color="text.secondary">{t("caseStudy.dashedLine")}: {reference.label}</Typography>
      )}
    </Box>
  );
}

// One bar split into parts of a whole.
function Split({ data = [] }) {
  const total = data.reduce((n, d) => n + d.value, 0);
  return (
    <Box>
      <Legend items={data.map((d) => ({ label: `${d.label}: ${d.value}`, color: COLOR[d.status] }))} />
      <Box sx={{ display: "flex", gap: "2px", height: 18, borderRadius: "4px", overflow: "hidden" }}>
        {data.map((d) => (
          <Tooltip key={d.label} title={`${d.label}: ${d.value} of ${total}`}>
            <Box sx={{ flex: d.value, bgcolor: COLOR[d.status] }} />
          </Tooltip>
        ))}
      </Box>
    </Box>
  );
}

// One square per case, for "x of y".
function Units({ total, over, overLabel, restLabel }) {
  return (
    <Box>
      <Legend
        items={[
          { label: `${overLabel}: ${over}`, color: COLOR.critical },
          { label: `${restLabel}: ${total - over}`, color: COLOR.neutral },
        ]}
      />
      <Box role="img" aria-label={`${over} of ${total}: ${overLabel}`} sx={{ display: "grid", gridTemplateColumns: "repeat(5, 17px)", gap: "4px" }}>
        {Array.from({ length: total }, (_, i) => (
          <Box key={i} sx={{ width: 17, height: 17, borderRadius: "3px", bgcolor: i < over ? COLOR.critical : COLOR.neutral }} />
        ))}
      </Box>
    </Box>
  );
}

const TYPES = { bars: Bars, split: Split, units: Units };

export default function Chart({ type, title, ...props }) {
  const Body = TYPES[type];
  if (!Body) return null;
  return (
    <Box component="figure" sx={{ m: 0, mt: 2.5 }}>
      <Typography component="figcaption" variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>{title}</Typography>
      <Body {...props} />
    </Box>
  );
}
