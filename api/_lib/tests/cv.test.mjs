import { test } from "node:test";
import assert from "node:assert/strict";
import { buildCv, withCvDefaults } from "../../../src/cv/buildCv.js";
import { buildGenerateSchema, normalizeFields, validateItemData } from "../sections.js";

const job = (slug, data) => ({ slug, data: { title: "Analyst", company: "Acme", period: "2026", description: ["Site bullet"], ...data } });

test("the CV follows the site data unless an entry has its own CV wording", () => {
  const plain = buildCv({ experience: [job("new-job", {})] }).experience[0];
  assert.deepEqual([plain.title, plain.company, plain.bullets], ["Analyst", "Acme", ["Site bullet"]]);

  const custom = buildCv({ experience: [job("new-job", { cvTitle: "Lead", cvBullets: ["CV bullet"] })] }).experience[0];
  assert.deepEqual([custom.title, custom.bullets], ["Lead", ["CV bullet"]]);
});

test("projects are opt-in, jobs and schools are opt-out", () => {
  const cv = buildCv({
    project: [{ slug: "a", data: { title: "Hidden", date: "2026", description: "d" } }, { slug: "b", data: { title: "Shown", date: "2026", description: "d", showOnCv: true } }],
    experience: [job("x", { showOnCv: false }), job("y", {})],
  });
  assert.deepEqual(cv.projects.map((p) => p.title), ["Shown"]);
  assert.equal(cv.experience.length, 1);
});

test("starting values stop applying once any CV field is saved", () => {
  assert.equal(withCvDefaults("experience", "bca-frontend-intern", {}).showOnCv, false);
  assert.deepEqual(withCvDefaults("experience", "bca-frontend-intern", { showOnCv: true }), { showOnCv: true });
});

test("a saved 'hide from CV' survives normalising, and Claude never writes CV fields", () => {
  const { data } = normalizeFields("experience", { title: "T", company: "C", period: "P", showOnCv: false });
  assert.equal(data.showOnCv, false);
  assert.deepEqual(validateItemData("experience", data), []);
  const keys = Object.keys(buildGenerateSchema("experience", "fields").properties.fields.properties);
  assert.ok(!keys.some((k) => k === "showOnCv" || k.startsWith("cv")), keys.join());
});
