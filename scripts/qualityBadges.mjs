// SPDX-FileCopyrightText: 2026 Marcel Petrick
// SPDX-License-Identifier: GPL-3.0-or-later
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { calculateMutationTestMetrics } from "mutation-testing-metrics";

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
const coverage = readJson("coverage/coverage-summary.json").total;
const mutation = readJson("reports/mutation/mutation.json");
const { metrics } =
  calculateMutationTestMetrics(mutation).systemUnderTestMetrics;

const directory = "dist/quality";
mkdirSync(directory, { recursive: true });

function writeBadge(name, label, score) {
  if (!Number.isFinite(score) || score < 0 || score > 100)
    throw new TypeError(`Invalid ${label} score`);
  const badge = {
    schemaVersion: 1,
    label,
    message: `${score.toFixed(2)}%`,
    color: "brightgreen",
  };
  writeFileSync(`${directory}/${name}.json`, JSON.stringify(badge) + "\n");
}

writeBadge("lines", "line coverage", coverage.lines.pct);
writeBadge("branches", "branch coverage", coverage.branches.pct);
if (metrics.totalValid === 0) throw new Error("Missing mutation results");
writeBadge("mutation", "mutation score", metrics.mutationScore);
