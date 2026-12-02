// Builds public/og-image.png, the 1200x630 card shown when a page is shared (LinkedIn, WhatsApp, X, Slack).
// Run after changing the text below:   node scripts/make-og-image.mjs
//
// It is a static file on purpose: with trailingSlash on, Next's generated /opengraph-image route answers
// with a redirect, and some social crawlers do not follow redirects for images.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(fs.readFileSync(path.join(root, "public", "logo.svg"), "utf8"));

const PILLS = ["Medical Billing & RCM", "EHR", "Practice Management", "IDR & Appeals"];

const card = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      background: "#0A1F44",
      padding: "72px 80px",
      color: "#FFFFFF",
    },
  },
  h(
    "div",
    { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 22 } },
      h("img", { src: LOGO, width: 84, height: 84, style: { borderRadius: 20, border: "2px solid #1F3A66" } }),
      h("div", { style: { fontSize: 44, fontWeight: 800, letterSpacing: -1 } }, "CareLineMD")
    ),
    h("div", { style: { fontSize: 26, color: "#93A5B8" } }, "thecarelinemd.com")
  ),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column", gap: 22 } },
    h(
      "div",
      { style: { fontSize: 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1000 } },
      "Get paid faster. Run your practice smarter."
    ),
    h(
      "div",
      { style: { fontSize: 28, color: "#B7C4D1", maxWidth: 960, lineHeight: 1.4 } },
      "Medical billing, revenue cycle management, and healthcare software built to work together."
    )
  ),
  h(
    "div",
    { style: { display: "flex", gap: 12 } },
    ...PILLS.map((p) =>
      h(
        "div",
        {
          key: p,
          style: {
            display: "flex",
            fontSize: 22,
            fontWeight: 700,
            color: "#3FC7D4",
            border: "2px solid #1F4E70",
            borderRadius: 999,
            padding: "8px 20px",
          },
        },
        p
      )
    )
  )
);

const res = new ImageResponse(card, { width: 1200, height: 630 });
const out = path.join(root, "public", "og-image.png");
fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
console.log("wrote", out, fs.statSync(out).size, "bytes");
