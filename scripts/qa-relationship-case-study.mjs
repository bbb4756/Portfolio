import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
function load(file) {
  const target = path.resolve(file);
  const loadedModule = { exports: {} };
  const compiled = ts.transpileModule(fs.readFileSync(target, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText;
  const scopedRequire = (name) => name.startsWith(".")
    ? name.endsWith(".json") ? require(path.resolve(path.dirname(target), name)) : load(path.resolve(path.dirname(target), `${name}.ts`))
    : require(name);
  vm.runInThisContext(`(function(require,module,exports){${compiled}\n})`, { filename: target })(scopedRequire, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}

const { projectSchema } = load("src/lib/schema.ts");
const { presentRelationshipProject, relationshipCaseStudy: content, relationshipScreens } = load("src/lib/relationship-case-study.ts");
const base = projectSchema.parse({ id: "existing-project", slug: content.slug, name: "Original", projectType: "personal", platform: "mobile-web", status: "published", presentation: { platform: "mobile-web", layout: "single-phone" }, updatedAt: "2026-12-16T00:00:00Z" });
for (const status of ["published", "draft", "archived"]) {
  const source = { ...base, status };
  const before = JSON.stringify(source);
  const result = presentRelationshipProject(source);
  assert.equal(JSON.stringify(source), before, "Rendering must not mutate CMS content");
  for (const key of ["id", "slug", "status", "order", "updatedAt", "blocks", "engineeringCaseIds", "relatedProjectIds"]) {
    assert.equal(result[key], source[key], `Preserve CMS ${key}`);
  }
  assert.deepEqual(result.presentation.mediaIds, relationshipScreens.map((screen) => screen.id));
  assert.equal(result.name, "연애 자폭 패턴 테스트");
  assert.equal(result.role, "1인 서비스 기획 및 개발");
  assert.equal(result.period, "2026.08 ~ 2026.12");
  projectSchema.parse(result);
}
for (const slug of ["ondaji", "donbangseok", "early-frontend-archive", "other-project"]) {
  const other = { ...base, slug };
  assert.equal(presentRelationshipProject(other), other, "Other projects must stay untouched");
}
assert.equal(content.cases.length, 6);
assert.equal(new Set(content.cases.map((item) => item.id)).size, 6);
assert.deepEqual(content.cases.map((item) => item.id), ["report-composition", "deterministic-engine", "purchase-snapshots", "pdf-rendering", "payment-access", "agent-harness"]);
assert.deepEqual(content.cases.map((item) => item.number), ["01", "02", "03", "04", "05", "06"]);
const caseComponent = fs.readFileSync("src/components/RelationshipCaseStudy.tsx", "utf8");
assert.ok(!caseComponent.includes("async-purchase-state"), "Remove the unsupported case diagram and conditional rendering");
assert.equal(content.serviceUrl, "https://www.resultmisang.com/relationship-test");
assert.equal(relationshipScreens.length, 3);
for (const screen of relationshipScreens) assert.ok(fs.statSync(path.join("public", screen.file)).size > 0);
for (const evidence of content.evidence) assert.ok(fs.statSync(path.join("public", evidence.file)).size > 0);
const pdf = content.cases.find((item) => item.id === "pdf-rendering");
assert.equal(pdf.measurements.length, 3);
assert.ok(pdf.verification.includes("서버 PDF"));
assert.ok(!JSON.stringify(pdf).includes("98%"), "Different measurement anchors cannot become one improvement ratio");
const { engineeringCaseSchema } = load("src/lib/schema.ts");
const { presentApprovedEngineering, presentApprovedProject } = load("src/lib/approved-public-copy.ts");
for (const slug of ["android-webview-map-rendering", "react-native-rendering-performance"]) {
  const source = engineeringCaseSchema.parse({ id: "cms-id", slug, title: "CMS original", status: "draft", projectIds: ["source-project"], mediaIds: [], result: "source result" });
  const before = JSON.stringify(source);
  const presented = presentApprovedEngineering(source);
  assert.equal(JSON.stringify(source), before, "Public copy cannot mutate the CMS record");
  for (const key of ["id", "slug", "status", "order", "projectIds", "mediaIds"]) assert.deepEqual(presented[key], source[key]);
  engineeringCaseSchema.parse(presented);
}
const otherCase = engineeringCaseSchema.parse({ id: "other", slug: "unrelated", title: "Unchanged", status: "published" });
assert.equal(presentApprovedEngineering(otherCase), otherCase);
const otherProject = { ...base, slug: "dapptunes" };
assert.equal(presentApprovedProject(otherProject), otherProject);
console.log("PASS: CMS identity, publication state and source immutability; unrelated projects; six cases; actual media; separate PDF measurements.");
