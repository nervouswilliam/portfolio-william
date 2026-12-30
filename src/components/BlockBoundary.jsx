import React from "react";
import { Typography } from "@mui/material";

// Content is editable, so one malformed block must never take the whole page down.
export default class BlockBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error("A content block could not be displayed:", error);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return this.props.showError ? (
      <Typography variant="caption" color="error" sx={{ display: "block", mb: 2 }}>
        This block could not be displayed. Check its JSON.
      </Typography>
    ) : null;
  }
}
