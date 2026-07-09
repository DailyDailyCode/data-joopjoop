"use client";

import { PageHeader } from "@/components/PageHeader";
import { PlaceCard } from "@/components/PlaceCard";
import { useApp } from "@/contexts/AppContext";
import { places } from "@/lib/data";

export default function MapPage() {
  const { favoritePlaceIds, viewedPlaceIds } = useApp();
  const radiusPlaces = places.filter((place)=>favoritePlaceIds.includes(place.id)||viewedPlaceIds.includes(place.id)).slice(0,4);
  return (
    <div className="page">
      <PageHeader title="나의 생활 반경" eyebrow="저장하고 살펴본 장소로 만든 지도" back="/places" />
      <p className="notice">ⓘ 실제 GPS 방문 기록이 아닌 즐겨찾기와 상세 조회를 바탕으로 만든 샘플 생활 반경이에요.</p>
      <section className="full-map">
        <span className="map-road" /><span className="map-road two" />
        <div className="map-sidebar">
          {radiusPlaces.map((place)=><PlaceCard place={place} compact key={place.id} />)}
        </div>
        {radiusPlaces.map((place,index)=><span className="pin" key={place.id} style={{left:`${34+(index*14)%52}%`,top:`${26+(index*19)%57}%`}}><span>{place.emoji}</span></span>)}
        <div style={{position:"absolute",left:"56%",top:"50%",width:270,height:270,transform:"translate(-50%,-50%)",borderRadius:"50%",background:"rgba(99,185,165,.14)",border:"2px dashed rgba(40,125,108,.42)"}} />
      </section>
    </div>
  );
}
