// The CV's layout. Written with createElement rather than JSX so Node can run it too.

import { createElement as h } from "react";
import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

// Carlito has the same letter widths as Calibri, which the original CV uses.
export function registerFonts({ regular, bold, italic }) {
  Font.register({
    family: "Carlito",
    fonts: [
      { src: regular },
      { src: bold, fontWeight: 700 },
      { src: italic, fontStyle: "italic" },
    ],
  });
  Font.registerHyphenationCallback((word) => [word]); // never split words
}

const styles = (k) =>
  StyleSheet.create({
    page: { fontFamily: "Carlito", fontSize: 10.2 * k, lineHeight: 1.18, paddingVertical: 30 * k, paddingHorizontal: 38, color: "#000",
      // Joined letters ("ti", "ft") come out wrong when software reads the PDF text.
      fontFeatureSettings: { liga: 0, clig: 0, dlig: 0, calt: 0 } },
    name: { fontSize: 14 * k, fontWeight: 700, textAlign: "center", textTransform: "uppercase", marginBottom: 8 * k },
    contacts: { flexDirection: "row", justifyContent: "space-around", marginBottom: 4 * k },
    heading: { fontWeight: 700, textTransform: "uppercase", borderBottomWidth: 1, borderBottomColor: "#000", marginTop: 6 * k, marginBottom: 3 * k },
    row: { flexDirection: "row", justifyContent: "space-between" },
    grow: { flex: 1, paddingRight: 12 },
    bold: { fontWeight: 700 },
    entry: { marginBottom: 3 * k },
    bulletRow: { flexDirection: "row", paddingLeft: 4 },
    dot: { width: 13 },
    link: { color: "#1155cc" },
  });

const bullets = (s, items) =>
  items.map((text, i) =>
    h(View, { key: i, style: s.bulletRow, wrap: false }, h(Text, { style: s.dot }, "•"), h(Text, { style: { flex: 1 } }, text))
  );

const heading = (s, text) => h(Text, { style: s.heading }, text);

// One line with the title on the left and the dates on the right.
const dated = (s, left, right) =>
  h(View, { style: s.row }, h(Text, { style: s.grow }, ...left), h(Text, { style: s.bold }, right));

export function CvDocument({ model, scale = 1 }) {
  const s = styles(scale);
  const { profile, education, projects, experience, additional } = model;

  return h(
    Document,
    { title: `${profile.name} - CV`, author: profile.name },
    h(
      Page,
      { size: "A4", style: s.page },
      h(Text, { style: s.name }, profile.name),
      h(
        View,
        { style: s.contacts },
        h(Link, { src: `mailto:${profile.email}`, style: s.link }, profile.email),
        profile.phone ? h(Text, null, profile.phone) : null,
        profile.linkedin ? h(Link, { src: profile.linkedin, style: s.link }, profile.linkedin.replace(/^https?:\/\/(www\.)?|\/$/g, "")) : null
      ),

      education.length ? heading(s, "Education") : null,
      ...education.map((e, i) =>
        h(
          View,
          { key: `ed${i}`, style: s.entry, wrap: false },
          dated(s, [h(Text, { style: s.bold }, e.school.toUpperCase())], e.period),
          h(Text, null, h(Text, { style: s.bold }, e.degree), e.note ? ` ${e.note}` : "", e.gpa ? ` (CGPA: ${e.gpa.replace(/\s+/g, "")})` : "")
        )
      ),

      experience.length ? heading(s, "Experience") : null,
      ...experience.map((x, i) =>
        h(
          View,
          { key: `ex${i}`, style: s.entry },
          dated(
            s,
            [
              h(Text, { style: s.bold }, x.company),
              x.location ? ` - ${x.location}` : "",
              x.link ? h(Text, null, " (", h(Link, { src: x.link, style: s.link }, x.link), ")") : "",
            ],
            x.period
          ),
          h(Text, { style: s.bold }, x.title),
          ...bullets(s, x.bullets)
        )
      ),

      projects.length ? heading(s, "Academic Projects") : null,
      ...projects.map((p, i) =>
        h(View, { key: `pr${i}` }, dated(s, [h(Text, { style: s.bold }, p.title)], p.year), ...bullets(s, p.bullets))
      ),

      additional.length ? heading(s, "Additional") : null,
      ...additional.map(([label, value], i) =>
        h(
          View,
          { key: `ad${i}`, style: s.bulletRow, wrap: false },
          h(Text, { style: s.dot }, "•"),
          h(Text, { style: { flex: 1 } }, h(Text, { style: s.bold }, `${label}: `), value)
        )
      )
    )
  );
}

export const countPages = (bytes) => {
  let text = "";
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return (text.match(/\/Type \/Page\b/g) ?? []).length;
};

// Tightens the type a little at a time until the CV fits on one page. Below about
// 90% it gets hard to read, so past that it is left on two and reported.
export async function fitToOnePage(render) {
  let result;
  for (const scale of [1, 0.96, 0.93, 0.9]) {
    const bytes = await render(scale);
    result = { bytes, scale, pages: countPages(bytes) };
    if (result.pages === 1) break;
  }
  return result;
}
