import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const projectRoot = process.cwd();
const entryFile = process.argv[2];

if (!entryFile) {
  console.error("Usage: node scripts/run-ts.mjs <path-to-ts-script>");
  process.exit(1);
}

const moduleCache = new Map();

function resolveModule(specifier, fromDir) {
  let target = specifier.startsWith("@/")
    ? path.resolve(projectRoot, "src", specifier.slice(2))
    : specifier.startsWith(".")
    ? path.resolve(fromDir, specifier)
    : null;

  if (!target) return null;

  const candidates = [
    target,
    `${target}.ts`,
    `${target}.tsx`,
    path.join(target, "index.ts"),
    path.join(target, "index.tsx"),
  ];

  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

function loadTsModule(filePath) {
  const absPath = path.resolve(filePath);
  if (moduleCache.has(absPath)) return moduleCache.get(absPath).exports;

  const source = fs.readFileSync(absPath, "utf8");
  const transpiled = ts.transpileModule(source, {
    fileName: absPath,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;

  const mod = { exports: {} };
  moduleCache.set(absPath, mod);
  const dir = path.dirname(absPath);

  const customRequire = (specifier) => {
    const resolved = resolveModule(specifier, dir);
    if (resolved) return loadTsModule(resolved);
    return require(specifier);
  };

  const fn = new Function("exports", "require", "module", "__filename", "__dirname", transpiled);
  fn(mod.exports, customRequire, mod, absPath, dir);
  return mod.exports;
}

loadTsModule(path.resolve(projectRoot, entryFile));
