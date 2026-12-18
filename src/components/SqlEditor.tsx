"use client";
import { useEffect, useRef } from "react";
import { basicSetup, EditorView } from "codemirror";
import { sql } from "@codemirror/lang-sql";
import { autocompletion, CompletionContext } from "@codemirror/autocomplete";
import { keymap } from "@codemirror/view";
import { indentWithTab } from "@codemirror/commands";
export default function SqlEditor({value,onChange,onRun,tables}:{value:string;onChange:(v:string)=>void;onRun:()=>void;tables:string[]}) {
 const host=useRef<HTMLDivElement>(null), view=useRef<EditorView|null>(null), run=useRef(onRun);
 useEffect(()=>{run.current=onRun},[onRun]);
 useEffect(()=>{if(view.current && view.current.state.doc.toString()!==value){view.current.dispatch({changes:{from:0,to:view.current.state.doc.length,insert:value}})}},[value]);
 useEffect(()=>{
  if(!host.current)return;
  const completion=(ctx:CompletionContext)=>{const word=ctx.matchBefore(/[\w.]*/);if(!word||word.from===word.to&&!ctx.explicit)return null;return {from:word.from,options:[...tables.map(t=>({label:t,type:"class"})),...["SELECT","FROM","WHERE","INNER JOIN","GROUP BY","ORDER BY","HAVING","LIMIT","COUNT","SUM","AVG","AS"].map(label=>({label,type:"keyword"}))]};};
  const editor=new EditorView({doc:value,extensions:[basicSetup,sql(),autocompletion({override:[completion]}),keymap.of([{key:"Mod-Enter",run:()=>{run.current();return true}},indentWithTab]),EditorView.updateListener.of(u=>{if(u.docChanged)onChange(u.state.doc.toString())})],parent:host.current});
  view.current=editor;return()=>{editor.destroy();view.current=null};
 // intentionally mount once; parent updates editor content through controlled typing
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);
 return <div ref={host} className="sql-editor" aria-label="SQL query editor"/>;
}
