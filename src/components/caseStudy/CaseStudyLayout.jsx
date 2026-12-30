import React from "react";
import {
  Box, Button, Chip, Container, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography,
} from "@mui/material";
import ArrowBack from "@mui/icons-material/ArrowBack";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BlockBoundary from "../BlockBoundary";
import Chart from "./Charts";

// A single scrolling case study: the answer first, then evidence, then detail.
const NAV_OFFSET = { xs: 56, sm: 76 }; // height of the fixed site navbar
const anchor = { scrollMarginTop: { xs: 112, sm: 132 } };

const Heading = ({ id, children }) => (
  <Typography id={id} variant="h5" component="h2" sx={{ fontWeight: 700, mt: 6, mb: 2, ...anchor }}>
    {children}
  </Typography>
);

const Card = ({ children, sx, ...props }) => (
  <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2, ...sx }} {...props}>
    {children}
  </Paper>
);

// `preview` renders it inside the admin, where there is no site navbar and unfinished facts are flagged.
export default function CaseStudyLayout({ data, preview = false, renderBlock }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const {
    facts = [], metrics = [], findings = [], recommendation = [], method = [], limitations = [], tables = [], team = [],
    links = [], showcase, headings = {},
  } = data;
  // Content can rename a section, e.g. "Findings" to "Solution" for a product concept.
  const title = (id, fallback = id) => headings[id] || t(`caseStudy.${fallback}`);
  const sections = [
    ["findings", findings], ["recommendation", recommendation], ["method", method],
    ["limitations", limitations], ["details", tables],
  ].filter(([, list]) => list.length > 0).map(([id]) => id);
  const shownFacts = facts.filter((f) => preview || f.value);
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f6f8fa", pt: preview ? 3 : { xs: 10, sm: 13 }, pb: 10 }}>
      <Container maxWidth="md">
        {!preview && (
          <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>{t("projectDetail.backToProjects")}</Button>
        )}

        <Typography component="h1" sx={{ fontWeight: 800, fontSize: { xs: "1.9rem", sm: "2.6rem" }, lineHeight: 1.15, mb: 2 }}>
          {data.headline}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 1 }}>{data.question}</Typography>
        <Typography sx={{ fontSize: "1.15rem", fontWeight: 600, mb: 3 }}>{data.answer}</Typography>
        {links.length > 0 && (
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3 }}>
            {links.filter((l) => /^https?:\/\//.test(l.url)).map((l) => (
              <Button key={l.url} variant="outlined" href={l.url} target="_blank" rel="noopener noreferrer" sx={{ textTransform: "none" }}>{l.label}</Button>
            ))}
          </Box>
        )}

        <Box component="dl" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5, m: 0, mb: 3 }}>
          {shownFacts.map((f) => (
            <Box key={f.label}>
              <Typography component="dt" variant="caption" color="text.secondary">{f.label}</Typography>
              <Box component="dd" sx={{ m: 0 }}>
                {f.value
                  ? <Typography variant="body2">{f.value}</Typography>
                  : <Chip size="small" variant="outlined" label="Empty: hidden on the public page" sx={{ borderStyle: "dashed" }} />}
              </Box>
            </Box>
          ))}
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 1.5 }}>
          {metrics.map((m) => (
            <Card key={m.label} sx={{ p: { xs: 1.5, sm: 2 } }}>
              <Typography sx={{ fontWeight: 800, fontSize: "1.6rem", lineHeight: 1.2 }}>{m.value}</Typography>
              <Typography variant="caption" color="text.secondary">{m.label}</Typography>
            </Card>
          ))}
        </Box>

        <Box
          component="nav"
          aria-label={t("caseStudy.sections")}
          sx={{ position: "sticky", top: preview ? 64 : NAV_OFFSET, zIndex: 10, bgcolor: "#f6f8fa", borderBottom: 1, borderColor: "divider", mt: 3, py: 0.5, display: "flex", gap: { xs: 0, sm: 0.5 }, justifyContent: { xs: "space-between", sm: "flex-start" }, overflowX: "auto" }}
        >
          {sections.map((id) => (
            <Button key={id} size="small" href={`#${id}`} sx={{ flexShrink: 0, textTransform: "none", minWidth: 0, px: { xs: 0.5, sm: 1 }, fontSize: { xs: "0.75rem", sm: "0.8125rem" } }}>{title(id)}</Button>
          ))}
        </Box>

        {showcase?.blocks?.length > 0 && (
          <Box sx={{ mx: { lg: -12 } }}>
            <Heading id="showcase">{showcase.title}</Heading>
            {showcase.blocks.map((block, i) => (
              <BlockBoundary key={i} showError={preview}>{renderBlock?.(block)}</BlockBoundary>
            ))}
          </Box>
        )}

        <Heading id="findings">{title("findings")}</Heading>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {findings.map((f, i) => (
            <BlockBoundary key={f.id ?? i} showError={preview}>
              <Card>
                <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1 }}>{i + 1}. {f.title}</Typography>
                <Typography color="text.secondary">{f.body}</Typography>
                {f.chart && <Chart {...f.chart} />}
                {f.extraChart && <Chart {...f.extraChart} />}
                {f.soWhat && (
                  <Typography sx={{ mt: 2.5, pl: 1.5, borderLeft: 3, borderColor: "primary.main", fontWeight: 600 }}>{f.soWhat}</Typography>
                )}
              </Card>
            </BlockBoundary>
          ))}
        </Box>

        {recommendation.length > 0 && (
          <>
            <Heading id="recommendation">{title("recommendation")}</Heading>
            <Card sx={{ borderLeft: 4, borderLeftColor: "primary.main" }}>
              <Box component="ol" sx={{ m: 0, pl: 2.5 }}>
                {recommendation.map((r) => <Typography component="li" key={r} sx={{ mb: 1 }}>{r}</Typography>)}
              </Box>
            </Card>
          </>
        )}

        {method.length > 0 && (
          <>
            <Heading id="method">{title("method")}</Heading>
            <Card>
              {method.map((m) => (
                <Box key={m.heading} sx={{ mb: 2, "&:last-child": { mb: 0 } }}>
                  <Typography sx={{ fontWeight: 700 }}>{m.heading}</Typography>
                  <Typography color="text.secondary">{m.body}</Typography>
                </Box>
              ))}
            </Card>
          </>
        )}

        {limitations.length > 0 && (
          <>
            <Heading id="limitations">{title("limitations", "scope")}</Heading>
            <Card>
              <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                {limitations.map((l) => <Typography component="li" key={l} color="text.secondary" sx={{ mb: 0.5 }}>{l}</Typography>)}
              </Box>
            </Card>
          </>
        )}

        {tables.length > 0 && <Heading id="details">{title("details")}</Heading>}
        {tables.map((table) => (
          <BlockBoundary key={table.title} showError={preview}>
          <Card component="details" sx={{ mb: 1.5, p: 0, "&[open] summary svg": { transform: "rotate(180deg)" } }}>
            <Box component="summary" sx={{ cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", p: 2, "&::-webkit-details-marker": { display: "none" } }}>
              <Typography sx={{ fontWeight: 600 }}>{table.title}</Typography>
              <ExpandMoreIcon />
            </Box>
            <TableContainer sx={{ px: 1, pb: 1 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>{table.headers.map((h) => <TableCell key={h} sx={{ fontWeight: 700 }}>{h}</TableCell>)}</TableRow>
                </TableHead>
                <TableBody>
                  {table.rows.map((row) => (
                    <TableRow key={row.join("|")}>{row.map((cell, i) => <TableCell key={i}>{cell}</TableCell>)}</TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
          </BlockBoundary>
        ))}

        {team.length > 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>{t("caseStudy.team")}: {team.join(", ")}</Typography>
        )}
      </Container>
    </Box>
  );
}
