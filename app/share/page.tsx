"use client";

import { Download, Link2, Share2 } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ShareCard } from "@/components/ShareCard";
import { useApp } from "@/contexts/AppContext";

type Ratio = "square" | "story";

export default function SharePage() {
  const { day, viewedPlaceIds, favoritePlaceIds, completedMissions } = useApp();
  const [ratio,setRatio]=useState<Ratio>("square");
  const [toast,setToast]=useState("");

  const createImage = async () => {
    const width=ratio==="story"?1080:1080;
    const height=ratio==="story"?1920:1080;
    const canvas=document.createElement("canvas");
    canvas.width=width; canvas.height=height;
    const ctx=canvas.getContext("2d");
    if(!ctx) throw new Error("Canvas를 사용할 수 없습니다.");
    const gradient=ctx.createLinearGradient(0,0,width,height);
    gradient.addColorStop(0,"#fffef9"); gradient.addColorStop(.65,"#e6f6f0"); gradient.addColorStop(1,"#ffefad");
    ctx.fillStyle=gradient; ctx.fillRect(0,0,width,height);
    ctx.fillStyle="#1f3440"; ctx.font="800 48px system-ui"; ctx.fillText("◒  나의 첫 달",90,110);
    const dayY=ratio==="story"?490:310;
    ctx.font="900 160px system-ui"; ctx.fillText(`Day ${day}`,90,dayY);
    ctx.fillStyle="#287d6c";ctx.font="700 38px system-ui";ctx.fillText("/ 30",95,dayY+70);
    ctx.fillStyle="#1f3440";ctx.font="800 58px system-ui";
    ctx.fillText(day>=30?"낯선 동네가":"새로운 동네가",90,dayY+190);
    ctx.fillText(day>=30?"내 동네가 되기까지.":"내 동네가 되는 중.",90,dayY+270);
    const statsY=dayY+400;
    const stats=[["장소 발견",viewedPlaceIds.length],["즐겨찾기",favoritePlaceIds.length],["미션 완료",completedMissions.length]];
    stats.forEach(([label,value],index)=>{
      const x=90+index*300;
      ctx.fillStyle="rgba(255,255,255,.76)";ctx.beginPath();ctx.roundRect(x,statsY,260,135,28);ctx.fill();
      ctx.fillStyle="#1f3440";ctx.font="900 52px system-ui";ctx.fillText(String(value),x+28,statsY+58);
      ctx.fillStyle="#6d7a7f";ctx.font="600 24px system-ui";ctx.fillText(String(label),x+28,statsY+100);
    });
    const bunnyX=width-300,bunnyY=height-330;
    ctx.fillStyle="#ffd96a";ctx.beginPath();ctx.arc(bunnyX+120,bunnyY-55,60,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#fffdfa";ctx.strokeStyle="#2c464a";ctx.lineWidth=8;
    ctx.beginPath();ctx.ellipse(bunnyX+65,bunnyY+10,34,95,-.15,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(bunnyX+145,bunnyY+8,34,95,.15,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(bunnyX+105,bunnyY+125,110,92,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle="#2c464a";ctx.beginPath();ctx.arc(bunnyX+70,bunnyY+120,8,0,Math.PI*2);ctx.arc(bunnyX+140,bunnyY+120,8,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#ef9d8b";ctx.beginPath();ctx.arc(bunnyX+105,bunnyY+148,7,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#287d6c";ctx.font="700 24px system-ui";ctx.fillText("새로운 동네가, 내 동네가 되기까지. 첫 달.",90,height-80);
    return new Promise<Blob>((resolve,reject)=>canvas.toBlob((blob)=>blob?resolve(blob):reject(new Error("이미지 생성 실패")),"image/png"));
  };

  const download=async()=>{
    const blob=await createImage();const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download=`first-moon-day-${day}-${ratio}.png`;link.click();URL.revokeObjectURL(url);setToast("공유 카드를 이미지로 저장했어요.");
  };
  const share=async()=>{
    const blob=await createImage();const file=new File([blob],`first-moon-day-${day}.png`,{type:"image/png"});
    if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({title:"나의 첫 달",text:`새로운 동네에서 Day ${day}/30`,files:[file]});}
    else await download();
  };
  const copy=async()=>{await navigator.clipboard.writeText(window.location.href);setToast("링크를 복사했어요.");};

  return (
    <div className="page page-narrow">
      <PageHeader title="나의 첫 달 공유하기" eyebrow={`Day ${day}의 기록`} back="/" />
      <div className="share-layout">
        <div className="share-controls">
          <div className="share-tabs"><button className={ratio==="square"?"active":""} onClick={()=>setRatio("square")}>1:1 피드</button><button className={ratio==="story"?"active":""} onClick={()=>setRatio("story")}>9:16 스토리</button></div>
          <article className="info-card"><span className="label">오늘의 문장</span><strong style={{fontSize:20}}>새로운 동네가<br/>내 동네가 되는 중.</strong><small>#첫달 #자취생활 #새로운동네</small></article>
          <button className="button block" onClick={share}><Share2 size={18}/>공유하기</button>
          <div className="field-row"><button className="button button-soft" onClick={download}><Download size={17}/>이미지 저장</button><button className="button button-ghost" onClick={copy}><Link2 size={17}/>링크 복사</button></div>
          <p style={{fontSize:11,color:"var(--muted)",lineHeight:1.6}}>지원되는 휴대폰에서는 네이티브 공유 창이 열리고, 지원하지 않는 환경에서는 PNG 이미지 저장으로 전환됩니다.</p>
        </div>
        <div className="share-card-frame"><ShareCard day={day} ratio={ratio} discovered={viewedPlaceIds.length} favorites={favoritePlaceIds.length} missions={completedMissions.length}/></div>
      </div>
      {toast&&<div className="toast" onAnimationEnd={()=>setTimeout(()=>setToast(""),1800)}>{toast}</div>}
    </div>
  );
}
