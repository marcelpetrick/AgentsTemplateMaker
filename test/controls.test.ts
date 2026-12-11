// SPDX-FileCopyrightText: 2026 Marcel Petrick
// SPDX-License-Identifier: GPL-3.0-or-later

import { expect, it } from "vitest";
import { byId } from "../src/dom";
import { settingControl } from "../src/settingControls";

it("reports an absent required element by ID", () => {
  expect(() => byId("missing-control", HTMLInputElement)).toThrow(
    "Missing element #missing-control",
  );
});

it("represents a multi-choice setting without available options as empty", () => {
  const parent = document.createElement("div");
  const setting = settingControl(parent, "empty-multi", {
    kind: "multi",
    label: { en: "Options", de: "Optionen" },
    initial: "",
  });
  expect(setting.wrapper).toBeInstanceOf(HTMLFieldSetElement);
  expect(setting.entries).toEqual([]);
  expect(setting.choices.value).toBe("");
});
