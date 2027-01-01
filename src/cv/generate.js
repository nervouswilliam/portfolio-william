// Builds the CV in the browser from the latest published content.
// Loaded only when someone asks for the CV, so visitors don't pay for the PDF library.

import { createElement as h } from "react";
import { pdf } from "@react-pdf/renderer";
import regular from "@expo-google-fonts/carlito/400Regular/Carlito_400Regular.ttf?url";
import bold from "@expo-google-fonts/carlito/700Bold/Carlito_700Bold.ttf?url";
import italic from "@expo-google-fonts/carlito/400Regular_Italic/Carlito_400Regular_Italic.ttf?url";
import { getSupabase } from "../lib/backend";
import { STATIC_ITEMS } from "../content/static";
import { buildCv } from "./buildCv.js";
import { CvDocument, fitToOnePage, registerFonts } from "./CvDocument.js";

const FILE_NAME = "Jeremiah_William_Sebastian_CV.pdf";
let fontsReady = false;

// Asks the database every time, so an edit shows up in the very next download.
async function loadContent() {
  const supabase = await getSupabase();
  const sections = ["experience", "education", "project", "cv"];
  const rows = await Promise.all(
    sections.map(async (section) => {
      if (!supabase) return STATIC_ITEMS[section] ?? [];
      const { data, error } = await supabase
        .from("content_items")
        .select("*")
        .eq("section", section)
        .eq("published", true)
        .order("position", { ascending: true });
      if (error) throw new Error(error.message);
      // The profile may not have been imported into the database yet.
      return data.length ? data : STATIC_ITEMS[section] ?? [];
    })
  );
  return Object.fromEntries(sections.map((section, i) => [section, rows[i]]));
}

export async function generateCv() {
  if (!fontsReady) {
    registerFonts({ regular, bold, italic });
    fontsReady = true;
  }
  const model = buildCv(await loadContent());
  const { bytes, pages } = await fitToOnePage(async (scale) => {
    const blob = await pdf(h(CvDocument, { model, scale })).toBlob();
    return new Uint8Array(await blob.arrayBuffer());
  });
  return { blob: new Blob([bytes], { type: "application/pdf" }), pages };
}

export async function downloadCv() {
  const { blob } = await generateCv();
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href: url, download: FILE_NAME });
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
