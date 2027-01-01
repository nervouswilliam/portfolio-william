import React from "react";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import { Box, Typography, Paper, useMediaQuery } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import { useTranslation } from "react-i18next";
import { useLocalizedItems } from "../content/useContent";

export default function ExperienceTimeline() {
  const { t } = useTranslation();
  // Two columns don't fit on a phone: the overflow widened the whole page and pushed the
  // fixed chat button and menu icon off screen. Narrow screens get one column instead.
  // A plain query string: the public pages have no ThemeProvider, so the theme form throws.
  const compact = useMediaQuery("(max-width:599.95px)", { noSsr: true });
  const { items } = useLocalizedItems("experience");
  const experiences = items.map((it) => ({ ...it.fields, description: it.fields.description || [] }));

  return (
    <Box
      id="experience"
      sx={{
        py: 8,
        px: { xs: 2, sm: 4, md: 8 },
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      <Typography
        variant="h4"
        align="center"
        fontWeight="bold"
        gutterBottom
      >
        {t("experience.heading")}
      </Typography>

      <Timeline
        position={compact ? "right" : "alternate"}
        sx={compact ? { px: 0, "& .MuiTimelineItem-root::before": { display: "none" } } : undefined}
      >
        {experiences.map((exp, index) => (
          <TimelineItem key={index}>
            {!compact && (
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                {exp.period}
              </TimelineOppositeContent>
            )}

            <TimelineSeparator>
              <TimelineDot color="primary">
                <WorkIcon />
              </TimelineDot>
              {index < experiences.length - 1 && <TimelineConnector />}
            </TimelineSeparator>

            <TimelineContent sx={{ py: "12px", px: { xs: 1.5, sm: 2 }, minWidth: 0 }}>
              <Paper
                elevation={3}
                sx={{
                  p: { xs: 2, sm: 3 },
                  overflowWrap: "anywhere",
                  borderRadius: 3,
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6,
                  },
                }}
              >
                {compact && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                    {exp.period}
                  </Typography>
                )}

                <Typography variant="h6" component="span" fontWeight="bold">
                  {exp.title}
                </Typography>

                <Typography variant="subtitle1" color="text.secondary">
                  {[exp.company, exp.location].filter(Boolean).join(" · ")}
                </Typography>

                {/* Bullet point description */}
                <Box component="ul" sx={{ mt: 2, pl: 3 }}>
                  {exp.description.map((point, i) => (
                    <Typography
                      key={i}
                      component="li"
                      variant="body1"
                      sx={{ mb: 1 }}
                    >
                      {point}
                    </Typography>
                  ))}
                </Box>
              </Paper>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Box>
  );
}
