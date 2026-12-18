"use client";
import React from "react";
type Props={children:React.ReactNode};
type State={failed:boolean};
export default class ErrorBoundary extends React.Component<Props,State>{
 state:State={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 componentDidCatch(error:Error){console.error("CaseFile SQL runtime error:",error.message);}
 render(){if(this.state.failed)return <main style={{minHeight:"100vh",background:"#080e16",color:"#dce7ef",display:"grid",placeItems:"center",padding:24,fontFamily:"sans-serif"}}><section style={{maxWidth:480,border:"1px solid #395064",padding:24,background:"#101a26"}}><h1>Investigation interrupted</h1><p style={{color:"#9aabba",lineHeight:1.6}}>An unexpected interface error occurred. Your last saved progress remains in this browser when storage is available.</p><button style={{padding:"10px 14px",background:"#b4f0e9",border:0,cursor:"pointer"}} onClick={()=>window.location.reload()}>Reload application</button></section></main>;return this.props.children;}
}
