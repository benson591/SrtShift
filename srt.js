"use strict";
function stamp(ms) {
  const two = n => String(n).padStart(2,"0");
  return two(Math.floor(ms/3600000))+":"+two(Math.floor(ms/60000)%60)+":"+
    two(Math.floor(ms/1000)%60)+","+String(ms%1000).padStart(3,"0");
}
function shiftSrt(source, offset) {
  if (!Number.isSafeInteger(offset) || Math.abs(offset)>86400000)
    throw Error("請輸入 ±86400000 以內的整數毫秒。");
  const blocks = source.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n")
    .replace(/^\s*\n/,"").trimEnd().split(/\n(?:[ \t]*\n)+/);
  const pattern = /^(\d{2,5}):([0-5]\d):([0-5]\d)[,.](\d{3})$/;
  let previousEnd = 0, previousStart = -1;
  const issues = [], cues = [];
  blocks.forEach((block,i)=>{
    const lines = block.split("\n");
    const fail = why => {throw Error("第 "+(i+1)+" 段"+why);};
    if (/^\d+$/.test(lines[0].trim())) lines.shift();
    const times = lines.shift().trim().split(/\s*-->\s*/);
    if(times.length!==2) fail("缺少正確時間軸。");
    let [start,end] = times.map(t=>{
      const m = pattern.exec(t);
      if (!m) fail("時間格式錯誤，請用 00:00:01,500。");
      return +m[1]*3600000 + +m[2]*60000 + +m[3]*1000 + +m[4] + offset;
    });
    if(end<=start) fail("結束時間必須晚於開始時間。");
    if(!lines.join("").trim() || lines.some(l=>l.includes("-->"))) fail("缺少字幕文字或段落空行。");
    if(start<0) fail("調整後早於零秒，請減少提前量。");
    if(end>=360000000000) fail("超過可輸出時間範圍。");
    if(start<previousStart) issues.push(i+1+"（順序異常）");
    else if(start<previousEnd) issues.push(i+1+"（重疊）");
    previousStart=start;
    previousEnd=Math.max(previousEnd,end);
    cues.push([i+1,stamp(start)+" --> "+stamp(end),...lines].join("\r\n"));
  });
  return {count:cues.length,issues,text:cues.join("\r\n\r\n")+"\r\n"};
}
if(typeof module!=="undefined") module.exports=shiftSrt;
