import React from "react";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from "@mui/lab";
import { Box, Typography, Paper } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import { useTranslation } from "react-i18next";
import { useLocalizedItems } from "../content/useContent";

export default function ExperienceTimeline() {
  const { t } = useTranslation();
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

      {/* One column: the cards get the full width, however long their bullet lists are. */}
      <Timeline
        position="right"
        sx={{ maxWidth: 960, mx: "auto", px: 0, "& .MuiTimelineItem-root::before": { display: "none" } }}
      >
        {experiences.map((exp, index) => (
          <TimelineItem key={index}>
            <TimelineSeparator>
              <TimelineDot color="primary" sx={{ p: { xs: 0.5, sm: 1 }, mt: 3 }}>
                <WorkIcon sx={{ fontSize: { xs: 16, sm: 22 } }} />
              </TimelineDot>
              {index < experiences.length - 1 && <TimelineConnector />}
            </TimelineSeparator>

            <TimelineContent sx={{ py: "12px", pl: { xs: 1.5, sm: 3 }, pr: 0, minWidth: 0 }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 3.5 },
                  overflowWrap: "anywhere",
                  borderRadius: 3,
                  border: "1px solid rgba(10, 25, 47, 0.1)",
                  boxShadow: "0 4px 18px rgba(10, 25, 47, 0.07)",
                  transition: "box-shadow 0.3s, border-color 0.3s",
                  "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: "0 8px 28px rgba(10, 25, 47, 0.12)",
                  },
                }}
              >
                {/* Title and company on the left, dates on the right; stacked on a phone. */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column-reverse", sm: "row" },
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: { xs: 1, sm: 2 },
                    pb: 2,
                    borderBottom: "1px solid rgba(10, 25, 47, 0.08)",
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h6" component="h3" fontWeight="bold" sx={{ lineHeight: 1.35 }}>
                      {exp.title}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 0.5 }}>
                      {[exp.company, exp.location].filter(Boolean).join(" · ")}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      flexShrink: 0,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 5,
                      fontWeight: 600,
                      color: "primary.dark",
                      backgroundColor: "rgba(25, 118, 210, 0.08)",
                    }}
                  >
                    {exp.period}
                  </Typography>
                </Box>

                {/* Bullet point description */}
                <Box component="ul" sx={{ mt: 2, mb: 0, pl: 2.5, listStyleType: "disc", "& li::marker": { color: "primary.main" } }}>
                  {exp.description.map((point, i) => (
                    <Typography
                      key={i}
                      component="li"
                      variant="body1"
                      sx={{ mb: 1.25, pl: 0.5, lineHeight: 1.7, color: "#3d4756", "&:last-of-type": { mb: 0 } }}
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
