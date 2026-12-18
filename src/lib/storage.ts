export type BoardItem = { id:string; caseId:string; kind:"CLUE"|"SUSPECT"; row:Record<string,unknown>; status:"UNRESOLVED"|"VERIFIED"|"SUSPICIOUS"; note:string; createdAt:string; x?:number; y?:number };
export type BoardLink = { id:string; caseId:string; from:string; to:string; label:string };
export type CaseOutcome = "SUPPORTED" | "THIN_EVIDENCE" | "FALSE_ACCUSATION";
export type GeneratedCase = { id:string; title:string; subtitle:string; difficulty:string; briefing:string; objective:string; tables:string[]; solution:string; suspect:string; motive:string; timestamp:string; hints:[string,string,string]; seed:string };
export type SavedState = {
 version:3; completed:string[]; clues:BoardItem[]; links:BoardLink[];
 history:Record<string,{query:string;ok:boolean;elapsed:string;count:number;at:string}[]>;
 score:number; hints:Record<string,number>; settings:{sound:boolean;accent:string};
 profile:{name:string}; achievements:string[]; lessonProgress:string[]; xpClaims:string[];
 streak:{lastDay:string;days:number}; generatedCases:GeneratedCase[]; outcomes:Record<string,CaseOutcome>; dailyClaims:string[];
};
const KEY="casefile-sql-v3";
export const initialState:SavedState={version:3,completed:[],clues:[],links:[],history:{},score:0,hints:{},settings:{sound:false,accent:"cyan"},profile:{name:"Rookie Detective"},achievements:[],lessonProgress:[],xpClaims:[],streak:{lastDay:"",days:0},generatedCases:[],outcomes:{},dailyClaims:[]};
const isObj=(v:unknown):v is Record<string,any>=>!!v&&typeof v==="object"&&!Array.isArray(v);
export function validateState(value:unknown):SavedState {
 if(!isObj(value)) throw new Error("Progress data must be an object.");
 const s=isObj(value.state)?value.state:value;
 if(s.version!==undefined&&![1,2,3].includes(s.version)) throw new Error("Unsupported progress version.");
 const completed=Array.isArray(s.completed)?[...new Set(s.completed.filter((x:any)=>typeof x==="string"))].slice(0,500):[];
 const clues=Array.isArray(s.clues)?s.clues.filter((x:any)=>isObj(x)&&typeof x.id==="string"&&typeof x.caseId==="string"&&isObj(x.row)).slice(0,1000).map((x:any)=>({...x,status:["VERIFIED","SUSPICIOUS","UNRESOLVED"].includes(x.status)?x.status:"UNRESOLVED",note:typeof x.note==="string"?x.note.slice(0,1000):"",x:Number.isFinite(x.x)?Math.max(0,Math.min(4000,x.x)):undefined,y:Number.isFinite(x.y)?Math.max(0,Math.min(4000,x.y)):undefined})):[ ];
 const history=isObj(s.history)?Object.fromEntries(Object.entries(s.history).slice(0,200).map(([k,v])=>[k,Array.isArray(v)?v.filter((x:any)=>isObj(x)&&typeof x.query==="string").slice(0,100):[]])):{};
 const generatedCases=Array.isArray(s.generatedCases)?s.generatedCases.filter((c:any)=>{
  if(!isObj(c)||typeof c.id!=="string"||!(c.id.startsWith("generated-")||c.id.startsWith("daily-"))||typeof c.seed!=="string"||c.seed.length>50000||typeof c.suspect!=="string"||typeof c.title!=="string"||typeof c.briefing!=="string"||typeof c.objective!=="string"||typeof c.solution!=="string"||!Array.isArray(c.tables)||!Array.isArray(c.hints))return false;
  const statements=c.seed.split(";").map((x:string)=>x.trim()).filter(Boolean);
  const safeSeed=statements.length>=4&&statements.every((x:string)=>/^(CREATE TABLE|INSERT INTO)\s+(personnel|access_events)\b/i.test(x))&&!/--|\/\*|\b(DROP|ALTER|ATTACH|DETACH|PRAGMA|TRIGGER|LOAD_EXTENSION|VACUUM)\b/i.test(c.seed);
  const safeSolution=/^(SELECT|WITH)\b/i.test(c.solution.trim())&&!/;\s*\S/.test(c.solution.trim())&&!/\b(INSERT|UPDATE|DELETE|DROP|ALTER|ATTACH|PRAGMA|LOAD_EXTENSION)\b/i.test(c.solution);
  return safeSeed&&safeSolution&&c.tables.every((x:any)=>typeof x==="string"&&["personnel","access_events"].includes(x))&&c.hints.length===3&&c.hints.every((x:any)=>typeof x==="string"&&x.length<5000);
 }).slice(0,50):[];
 const validOutcomes:CaseOutcome[]=["SUPPORTED","THIN_EVIDENCE","FALSE_ACCUSATION"];
 return {...initialState,...s,version:3,completed,clues,links:Array.isArray(s.links)?s.links.filter((x:any)=>isObj(x)&&typeof x.id==="string"&&typeof x.caseId==="string"&&typeof x.from==="string"&&typeof x.to==="string"&&x.from!==x.to&&clues.some((c:any)=>c.id===x.from&&c.caseId===x.caseId)&&clues.some((c:any)=>c.id===x.to&&c.caseId===x.caseId)&&typeof x.label==="string").slice(0,1000):[],history,generatedCases,outcomes:isObj(s.outcomes)?Object.fromEntries(Object.entries(s.outcomes).filter(([k,v])=>typeof k==="string"&&validOutcomes.includes(v as CaseOutcome))):{},dailyClaims:Array.isArray(s.dailyClaims)?[...new Set(s.dailyClaims.filter((x:any)=>typeof x==="string"))].slice(-365):[],score:Number.isFinite(s.score)?Math.max(0,Math.min(1000000,Math.floor(s.score))):0,hints:isObj(s.hints)?Object.fromEntries(Object.entries(s.hints).filter(([,v])=>Number.isInteger(v)&&Number(v)>=0&&Number(v)<=3)): {},settings:{sound:!!s.settings?.sound,accent:["cyan","amber","mint","rose"].includes(s.settings?.accent)?s.settings.accent:"cyan"},profile:{name:typeof s.profile?.name==="string"?s.profile.name.slice(0,40):initialState.profile.name},achievements:Array.isArray(s.achievements)?[...new Set(s.achievements.filter((x:any)=>typeof x==="string"))].slice(0,100):[],lessonProgress:Array.isArray(s.lessonProgress)?[...new Set(s.lessonProgress.filter((x:any)=>typeof x==="string"))].slice(0,100):[],xpClaims:Array.isArray(s.xpClaims)?[...new Set(s.xpClaims.filter((x:any)=>typeof x==="string"))].slice(-5000):[],streak:isObj(s.streak)?{lastDay:typeof s.streak.lastDay==="string"?s.streak.lastDay:"",days:Math.max(0,Math.min(10000,Number(s.streak.days)||0))}:initialState.streak};
}
export function loadState():SavedState {try{if(typeof window==="undefined")return initialState;const raw=localStorage.getItem(KEY)??localStorage.getItem("casefile-sql-v2")??localStorage.getItem("casefile-sql-v1");return raw?validateState(JSON.parse(raw)):initialState;}catch{return initialState;}}
export function saveState(state:SavedState){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
export function exportState(state:SavedState){return JSON.stringify({app:"CaseFile SQL",version:3,exportedAt:new Date().toISOString(),state},null,2);}
export function rankFor(score:number){return score>=3000?"CHIEF INVESTIGATOR":score>=1800?"MASTER DETECTIVE":score>=1100?"SPECIAL INVESTIGATOR":score>=650?"SENIOR DETECTIVE":score>=300?"FIELD DETECTIVE":score>=100?"JUNIOR INVESTIGATOR":"ROOKIE DETECTIVE";}
export function awardOnce(state:SavedState,key:string,xp:number):SavedState {if(state.xpClaims.includes(key))return state;return {...state,score:state.score+Math.max(0,Math.floor(xp)),xpClaims:[...state.xpClaims,key]};}
export function localDay(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;}
export function updateStreak(state:SavedState,date=new Date()):SavedState {const today=localDay(date);if(state.streak.lastDay===today)return state;const previous=new Date(date);previous.setDate(previous.getDate()-1);const yesterday=localDay(previous);return {...state,streak:{lastDay:today,days:state.streak.lastDay===yesterday?state.streak.days+1:1}};}
