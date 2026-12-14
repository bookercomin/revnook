import site from "./site.json" with { type: "json" };

// Free Sales Snapshot (Google Form), used on the /fit-call/ landing page.
// Paste the form link into "snapshotFormUrl" in site.json. Until then,
// the buttons scroll to the Sales Snapshot section instead of opening a tab.
const url = (site.snapshotFormUrl || "").trim();

export default {
  url: url || "#snapshot",
  attrs: url ? ' target="_blank" rel="noopener"' : ""
};
