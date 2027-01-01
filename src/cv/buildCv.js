// Turns the site's content into what the CV prints. Pure, so it can be tested in Node.

import { CV_DEFAULTS, CV_PROFILE } from "./defaults.js";

export const CV_KEYS = ["showOnCv", "cvTitle", "cvCompany", "cvLink", "cvPeriod", "cvBullets", "cvSchool", "cvNote"];

// An entry whose CV fields were never saved takes the starting values for its slug.
export function withCvDefaults(section, slug, data = {}) {
  if (CV_KEYS.some((key) => data[key] !== undefined)) return data;
  return { ...data, ...CV_DEFAULTS[section]?.[slug] };
}

const list = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((s) => String(s).trim()).filter(Boolean);
const bulletsOf = (d) => (list(d.cvBullets).length ? list(d.cvBullets) : list(d.description));

// `content` is { experience, education, project, cv }: published items in site order.
export function buildCv(content) {
  const entries = (section) => (content[section] ?? []).map((item) => withCvDefaults(section, item.slug, item.data));
  const profile = { ...CV_PROFILE, ...content.cv?.[0]?.data };

  return {
    profile,
    education: entries("education")
      .filter((d) => d.showOnCv !== false)
      .map((d) => ({
        school: d.cvSchool || d.school,
        period: d.cvPeriod || d.period,
        degree: d.degree,
        note: d.cvNote || "",
        gpa: d.gpa || "",
      })),
    // Projects are opt-in: the site shows many more than fit on one page.
    projects: entries("project")
      .filter((d) => d.showOnCv === true)
      .map((d) => ({ title: d.cvTitle || d.title, year: d.date, bullets: bulletsOf(d) })),
    experience: entries("experience")
      .filter((d) => d.showOnCv !== false)
      .map((d) => ({
        company: d.cvCompany || d.company,
        location: d.location || "",
        link: d.cvLink || "",
        period: d.cvPeriod || d.period,
        title: d.cvTitle || d.title,
        bullets: bulletsOf(d),
      })),
    additional: [
      ["Technical Skills", profile.skills],
      ["Language Skills", profile.languages],
      ["Work Authorization", profile.workAuthorization],
    ].filter(([, value]) => value),
  };
}
