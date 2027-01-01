import React, { useState } from "react";
import { Alert, Box, Button, CircularProgress } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";

// Builds the CV exactly as a visitor would get it, and says whether it fits on one page.
export default function CvPreview() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null); // { url, pages } | { error }

  const build = async () => {
    setBusy(true);
    setResult((previous) => {
      if (previous?.url) URL.revokeObjectURL(previous.url);
      return null;
    });
    try {
      const { generateCv } = await import("../cv/generate");
      const { blob, pages } = await generateCv();
      setResult({ url: URL.createObjectURL(blob), pages });
    } catch (e) {
      setResult({ error: e.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      <Button variant="outlined" startIcon={busy ? <CircularProgress size={16} /> : <VisibilityIcon />} onClick={build} disabled={busy}>
        {busy ? "Building your CV…" : "Check my CV"}
      </Button>
      {result?.error && <Alert severity="error" sx={{ mt: 2 }}>{result.error}</Alert>}
      {result?.url && (
        <Alert
          severity={result.pages === 1 ? "success" : "warning"}
          sx={{ mt: 2 }}
          action={<Button color="inherit" size="small" href={result.url} target="_blank" rel="noopener">Open PDF</Button>}
        >
          {result.pages === 1
            ? "Your CV fits on one page."
            : `Your CV runs to ${result.pages} pages. Hide an entry or shorten some bullet points.`}
        </Alert>
      )}
    </Box>
  );
}
