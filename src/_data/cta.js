import site from "./site.json" with { type: "json" };

// The free sales audit is the main call to action across the site.
// Set "interestFormUrl" in site.json to your interest form link. Until then,
// the buttons open an email to you with the subject "Free sales audit".
const formUrl = (site.interestFormUrl || "").trim();

export default {
  label: "Get your free sales audit",
  url: formUrl || `mailto:${site.email}?subject=Free%20sales%20audit`,
  isForm: Boolean(formUrl)
};
