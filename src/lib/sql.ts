import type { Database } from "sql.js";
let sqlPromise:Promise<any>|null=null;
async function getSql(){if(!sqlPromise){sqlPromise=(async()=>{const init=(await import("sql.js")).default;return init({locateFile:(file:string)=>`/${file}`});})().catch(error=>{sqlPromise=null;throw error;});}return sqlPromise;}
export async function createDatabase(seed:string):Promise<Database>{if(typeof window==="undefined")throw new Error("SQL engine only runs in browser.");const SQL=await getSql();const db=new SQL.Database();try{db.run(seed);return db;}catch(error){db.close();throw error;}}
export function runSql(db:Database,query:string){const started=performance.now();try{const normalized=query.trim();if(!normalized)throw new Error("Query is empty. Write a SELECT statement first.");if(normalized.length>12000)throw new Error("Query is too long (maximum 12,000 characters).");const clean=normalized.replace(/;\s*$/,"" );if(clean.includes(";"))throw new Error("Only one SQL statement can be executed at a time.");if(!/^(SELECT|WITH|EXPLAIN)\b/i.test(clean))throw new Error("Read-only mode: only SELECT, WITH and EXPLAIN queries are allowed.");if(/\b(INSERT|UPDATE|DELETE|REPLACE|CREATE|DROP|ALTER|ATTACH|DETACH|VACUUM|PRAGMA|REINDEX|ANALYZE|RECURSIVE|LOAD_EXTENSION|READFILE|WRITEFILE)\b/i.test(clean))throw new Error("This investigation database is read-only. Data-changing, recursive and administrative statements are blocked.");const results=db.exec(clean);const elapsed=performance.now()-started;const first=results[0];const rows=first?first.values.map((r:any[])=>Object.fromEntries(first.columns.map((c:string,i:number)=>[c,r[i]]))):[];return {ok:true,columns:first?.columns??[],rows,elapsed:elapsed.toFixed(2),count:rows.length,error:"",warning:/\bSELECT\b/i.test(clean)&&!(/\bWHERE\b/i.test(clean)||/\bLIMIT\b/i.test(clean))?"No WHERE/LIMIT clause. Review the number of rows scanned.":""};}catch(e:any){return {ok:false,columns:[],rows:[],elapsed:(performance.now()-started).toFixed(2),count:0,error:translateError(String(e.message??e)),warning:""};}}
export function translateError(message:string){if(/no such table/i.test(message))return "Table not found. Check the Schema Explorer.";if(/no such column/i.test(message))return "Column not found. Check spelling and table aliases.";if(/syntax error/i.test(message))return "SQL syntax error. Check commas, quotes, parentheses and clause order.";if(/misuse of aggregate/i.test(message))return "Aggregate misuse. Check GROUP BY and HAVING.";if(/ambiguous column/i.test(message))return "Ambiguous column. Prefix it with the correct table alias.";if(/read-only mode|only select|blocked/i.test(message))return message;return `Query could not run: ${message}`;}
export function getSchema(db:Database){const tables=db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name");return (tables[0]?.values??[]).map(([name]:any[])=>{const safe=String(name).replaceAll('"','""');const info=db.exec(`PRAGMA table_info("${safe}")`);const sample=db.exec(`SELECT * FROM "${safe}" LIMIT 1`);return {name,columns:(info[0]?.values??[]).map((r:any[])=>({name:r[1],type:r[2],pk:!!r[5]})),sample:sample[0]?.values?.[0]??[]};});}

/** Create a new isolated SQLite database from a previously exported sql.js byte array. */
export async function restoreDatabase(bytes: Uint8Array): Promise<Database> {
  if (typeof window === "undefined") throw new Error("SQL engine only runs in browser.");
  const SQL = await getSql();
  return new SQL.Database(bytes);
}

/** Export a sql.js database for optional local persistence. */
export function exportDatabase(db: Database): Uint8Array {
  return db.export();
}

/** Split SQL statements on semicolons outside quoted literals/identifiers. */
export function splitSqlStatements(source: string): string[] {
  const out: string[] = []; let start = 0; let quote = ""; let lineComment = false; let blockComment = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i], n = source[i + 1];
    if (lineComment) { if (c === "\n") lineComment = false; continue; }
    if (blockComment) { if (c === "*" && n === "/") { blockComment = false; i++; } continue; }
    if (quote) {
      if (c === quote) { if (n === quote) i++; else quote = ""; }
      continue;
    }
    if (c === "-" && n === "-") { lineComment = true; i++; continue; }
    if (c === "/" && n === "*") { blockComment = true; i++; continue; }
    if (c === "'" || c === '"' || c === "`" || c === "[") { quote = c === "[" ? "]" : c; continue; }
    if (c === ";") { const part = source.slice(start, i).trim(); if (part) out.push(part); start = i + 1; }
  }
  const tail = source.slice(start).trim(); if (tail) out.push(tail);
  if (quote || blockComment) throw new Error("Unclosed SQL quote or block comment.");
  return out;
}

/** Restrict personal sandbox statements to the explicitly supported learning subset. */
export function isAllowedSandboxStatement(statement: string): boolean {
  return /^(SELECT|WITH|INSERT|UPDATE|DELETE|CREATE\s+(?:TEMP(?:ORARY)?\s+)?TABLE)\b/i.test(statement.trim());
}
