import ts from 'typescript';
import fs from 'node:fs';
const config=ts.readConfigFile('tsconfig.json',ts.sys.readFile);
const parsed=ts.parseJsonConfigFileContent(config.config,ts.sys,process.cwd());
const p=ts.createProgram(parsed.fileNames,parsed.options);
const log=s=>fs.appendFileSync('typecheck-files.log',s+'\n');
let ds=[...p.getOptionsDiagnostics(),...p.getGlobalDiagnostics(),...p.getSyntacticDiagnostics()];
for(const f of p.getSourceFiles()){
 if(f.isDeclarationFile)continue;
 log('START '+f.fileName);const t=Date.now();ds.push(...p.getSemanticDiagnostics(f));log('DONE '+(Date.now()-t)+'ms '+f.fileName);
}
fs.writeFileSync('typecheck-errors.log',ts.formatDiagnostics(ds,{getCanonicalFileName:x=>x,getCurrentDirectory:()=>process.cwd(),getNewLine:()=> '\n'}));
log('COMPLETE '+ds.length+' errors');process.exitCode=ds.length?1:0;
