import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const releaseFiles = [
  "src/routeTree.gen.ts",
  "src/lib/ai-programme.functions.ts",
  "src/routes/_authenticated/ai-programme.tsx",
  "src/components/CurriculumSourceRegistry.tsx",
  "src/lib/ai-education-premium.functions.ts",
  "src/lib/ai-education-premium.ts",
].map((file) => path.join(root, file));
const config = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
if (config.error) throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, "\n"));
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
const program = ts.createProgram(releaseFiles, parsed.options);
const diagnostics = [
  ...program.getOptionsDiagnostics(),
  ...program.getGlobalDiagnostics(),
  ...program.getSyntacticDiagnostics(),
  ...releaseFiles.flatMap((file) => {
    const source = program.getSourceFile(file);
    return source ? program.getSemanticDiagnostics(source) : [];
  }),
];
if (diagnostics.length) {
  console.error(
    ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCanonicalFileName: (file) => file,
      getCurrentDirectory: () => root,
      getNewLine: () => "\n",
    }),
  );
  process.exitCode = 1;
} else {
  console.log(`PASS: release-scope TypeScript check (${releaseFiles.length} entry files).`);
}
