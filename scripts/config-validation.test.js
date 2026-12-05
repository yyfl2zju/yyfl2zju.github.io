import test from "node:test";
import assert from "node:assert/strict";
import { loadConfigs, validateConfigs } from "./config-validation.js";
import { parseConfig } from "../src/utils/parseConfig.js";

test("current configuration and asset references are valid", () => {
  assert.deepEqual(validateConfigs(loadConfigs()), []);
});
test("JSONC supports comments without corrupting strings", () => {
  const source = '{ // heading\n "url": "https://example.com/*keep*/", /* note */ "value": 1 }';
  assert.equal(parseConfig(source, "theme.jsonc", true).url, "https://example.com/*keep*/");
  assert.throws(() => parseConfig(source, "content.json"), /content.json:1:/);
  assert.throws(() => parseConfig('{"value":}', "broken.json"), /broken.json:1:/);
});
test("missing required fields report their file and location", () => {
  const config = loadConfigs();
  delete config["hero.json"].primaryLinks;
  assert.match(validateConfigs(config).join("\n"), /hero.json.*primaryLinks/);
});
test("duplicate publication IDs and unknown preview IDs are rejected", () => {
  const config = loadConfigs();
  config["publications.json"][1].id = config["publications.json"][0].id;
  config["publication-previews.json"]["ghost-paper"] = { template: "basic" };
  const errors = validateConfigs(config).join("\n");
  assert.match(errors, /duplicate ID/);
  assert.match(errors, /ghost-paper: no publication/);
});
test("publications without custom previews are valid", () => {
  const config = loadConfigs();
  config["publication-previews.json"] = {};
  assert.deepEqual(validateConfigs(config), []);
});
test("missing assets and invalid chart values are rejected", () => {
  const config = loadConfigs();
  const id = config["publications.json"][0].id;
  config["publication-previews.json"][id] = {
    template: "basic",
    figure: "assets/does-not-exist.png",
    rows: [{ label: "Accuracy", value: "2" }],
  };
  const errors = validateConfigs(config, () => false).join("\n");
  assert.match(errors, /asset not found/);
  assert.match(errors, /rows\/0\/value/);
});
test("layout-specific fields and unknown keys are checked", () => {
  const config = loadConfigs();
  const id = config["publications.json"][0].id;
  config["publication-previews.json"][id] = {
    template: "budget",
    takeaway: "t", intro: "i", headline: "h", method: "m",
    figure: "assets/publications/cdsf.jpg", figureCaption: "c",
    steps: [{ title: "s", text: "x" }],
    highlight: "hl", highlightLabel: "hll", highlightContext: "hc",
    resultTitle: "rt", resultNote: "rn",
    rows: [{ label: "10%", value: "0.5", secondary: "0.2" }],
    source: "#", sourceLabel: "sl", footnote: "f",
    ablationRows: [{ label: "A", value: "0.5" }],
  };
  delete config["publication-previews.json"][id].ablationRows;
  assert.match(validateConfigs(config).join("\n"), /ablationRows: required/);
  config["education.json"].enable = true;
  assert.match(validateConfigs(config).join("\n"), /additionalProperty.*enable/);
});

test("fixed templates support minimal basic, narrative and legacy layout configs", () => {
  const config = loadConfigs();
  const id = config["publications.json"][0].id;
  config["publication-previews.json"][id] = { template: "basic", abstractExpanded: true };
  assert.deepEqual(validateConfigs(config), []);

  config["publication-previews.json"][id] = {
    template: "narrative", takeaway: "t", intro: "i", headline: "h", method: "m",
    figure: "assets/publications/cdsf.jpg", figureCaption: "c",
    steps: [{ title: "s", text: "x" }],
    blendFigureBackground: false, labels: { idea: "Research question" },
  };
  assert.deepEqual(validateConfigs(config), []);
  delete config["publication-previews.json"][id].figure;
  assert.match(validateConfigs(config).join("\n"), /figure: required for narrative/);

  config["publication-previews.json"][id] = {
    layout: "narrative", takeaway: "t", intro: "i", headline: "h", method: "m",
    figure: "assets/publications/cdsf.jpg", figureCaption: "c",
    steps: [{ title: "s", text: "x" }],
  };
  assert.deepEqual(validateConfigs(config), []);
});
