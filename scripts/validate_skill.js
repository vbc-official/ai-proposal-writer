#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-proposal-writer",
  "title": "AI Proposal Writer - Write persuasive B2B client proposals with scope, deliverables, timeline, ROI, and pricing tiers | Soạn đề xuất giải pháp và hồ sơ chào thầu dịch vụ B2B thuyết phục khách hàng",
  "description": "Write persuasive B2B client proposals with scope, deliverables, timeline, ROI, and pricing tiers. Soạn đề xuất giải pháp và hồ sơ chào thầu dịch vụ B2B thuyết phục khách hàng. Target: Agencies, B2B Sales, Freelancers / Agency, Kinh doanh B2B.",
  "prompts": [
    "Draft a B2B service proposal, RFP response, consulting pitch, or agency retainer offer",
    "Turn rough discovery call notes into a structured, client-ready commercial proposal",
    "Define strict Scope & Exclusions to prevent scope creep while keeping the tone collaborative"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
