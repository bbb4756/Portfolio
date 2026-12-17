import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const cache = new Map();
function load(file) {
  const target = path.resolve(file);
  if (cache.has(target)) return cache.get(target).exports;
  const loadedModule = { exports: {} };
  cache.set(target, loadedModule);
  const code = ts.transpileModule(fs.readFileSync(target, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText;
  const scopedRequire = (name) => name.startsWith(".")
    ? name.endsWith(".json") ? require(path.resolve(path.dirname(target), name)) : load(path.resolve(path.dirname(target), `${name}.ts`))
    : require(name);
  vm.runInThisContext(`(function(require,module,exports){${code}\n})`, { filename: target })(scopedRequire, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}

const { isOndajiReleaseEnabled } = load("src/lib/preview/ondaji-release.ts");
const { getOndajiEngineeringCase } = load("src/lib/preview/ondaji-engineering.ts");
const articles = JSON.parse(fs.readFileSync("content/preview/ondaji-engineering.json", "utf8"));
assert.equal(articles.length, 7);
for (const [environment, flag, expected] of [
  ["preview", undefined, true], ["preview", "false", true],
  ["production", undefined, false], ["production", "false", false],
  ["production", "TRUE", false], ["production", "true", true],
  [undefined, "true", false], ["invalid", "true", false],
]) {
  if (environment === undefined) delete process.env.CMS_ENVIRONMENT;
  else process.env.CMS_ENVIRONMENT = environment;
  if (flag === undefined) delete process.env.ONDAJI_APPROVED_RELEASE;
  else process.env.ONDAJI_APPROVED_RELEASE = flag;
  assert.equal(isOndajiReleaseEnabled(), expected);
  for (const article of articles) {
    const result = getOndajiEngineeringCase(article.slug);
    assert.equal(Boolean(result), expected);
    if (expected) assert.equal(JSON.stringify(result), JSON.stringify(article));
  }
  assert.equal(getOndajiEngineeringCase("react-native-webview-bridge"), undefined);
  assert.equal(getOndajiEngineeringCase("sentry-frontend-observability"), undefined);
  assert.equal(getOndajiEngineeringCase("unknown-case"), undefined);
}
console.log("PASS: release gate matrix, seven versioned articles, and unrelated CMS URL fallback.");
