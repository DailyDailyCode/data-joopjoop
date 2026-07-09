"use client";

import { AlertTriangle, LampDesk, Route, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";

const routes = [
  {id:"fast",title:"빠른 길",icon:"⚡",time:"12분",description:"가장 짧은 샘플 경로 · 860m",color:"#ef8f7c"},
  {id:"main",title:"큰길 우선",icon:"🛣️",time:"15분",description:"넓은 도로 비중이 높은 참고 경로",color:"#63b9a5"},
  {id:"light",title:"밝은 거리 우선",icon:"💡",time:"17분",description:"가로등·편의점 샘플 지점 우선",color:"#e5b63f"},
];

export default function RoutePage() {
  const [selected,setSelected]=useState("main");
  const active=routes.find((route)=>route.id===selected) ?? routes[1];
  return (
    <div className="page">
      <PageHeader title="안심 이동 참고" eyebrow="낯선 길에서 선택지를 하나 더" back="/" />
      <div className="route-layout">
        <aside>
          <div className="route-options">
            {routes.map((route)=><button className={`route-option ${selected===route.id?"active":""}`} onClick={()=>setSelected(route.id)} key={route.id}><h3><span>{route.icon} {route.title}</span><strong>{route.time}</strong></h3><p>{route.description}</p></button>)}
          </div>
          <div className="safety-notice"><AlertTriangle size={18}/><span>이 경로 정보는 참고용이며 실제 안전을 보장하지 않습니다. 주변 상황을 직접 확인하고 가능하면 밝고 사람이 많은 길을 이용해주세요.</span></div>
        </aside>
        <section className="route-map">
          <span className="map-road" /><span className="map-road two" />
          <div className="route-line" style={{background:active.color}} />
          <span className="pin" style={{left:"26%",top:"34%"}}><span>🏪</span></span>
          <span className="pin" style={{left:"58%",top:"60%"}}><span>💡</span></span>
          <span className="pin" style={{left:"74%",top:"28%"}}><span>📷</span></span>
          <div className="map-label">{active.icon} {active.title} · {active.time}</div>
          <div style={{position:"absolute",right:16,bottom:16,display:"flex",gap:8}}>
            <span className="status-pill"><LampDesk size={14}/> 가로등 샘플 8</span>
            <span className="status-pill"><ShieldCheck size={14}/> 편의점 3</span>
            <span className="status-pill"><Route size={14}/> 1.1km</span>
          </div>
        </section>
      </div>
    </div>
  );
}
