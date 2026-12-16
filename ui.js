"use strict";
const el=id=>document.getElementById(id);
let source=null, output=null, revision=0;
function render(){
  el("save").disabled=true;
  el("preview").textContent="";
  if(source===null) return;
  try{
    output=shiftSrt(source,el("ms").valueAsNumber);
    el("status").textContent=output.count+" 段字幕 · "+
      (output.issues.length?"請檢查第 "+output.issues.slice(0,10).join("、")+" 段，異常共 "+output.issues.length+" 段":"未發現時間重疊或順序異常");
    el("preview").textContent=output.text.slice(0,4000)+(output.text.length>4000?"…（預覽截斷）":"");
    el("save").disabled=false;
  }catch(error){el("status").textContent=error.message;}
}
el("file").onchange=async()=>{
  const id=++revision, file=el("file").files[0];
  source=null;
  render();
  el("status").textContent=file?"讀取中…":"請選擇檔案。";
  if(!file)return;
  try{
    const bytes=await file.arrayBuffer();
    if(id!==revision)return;
    source=new TextDecoder("utf-8",{fatal:true}).decode(bytes);
    render();
  }catch{if(id===revision)el("status").textContent="無法讀取，請確認檔案使用 UTF-8 編碼。";}
};
el("ms").oninput=render;
for(const [id,delta] of [["early",-500],["late",500]]){
  el(id).onclick=()=>{el("ms").value=(el("ms").valueAsNumber||0)+delta;render();};
}
el("save").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([output.text],{type:"text/plain;charset=utf-8"}));
  a.download=el("file").files[0].name.replace(/\.srt$/i,"")+".shifted.srt";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
