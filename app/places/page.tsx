"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { PlaceCard } from "@/components/PlaceCard";
import { places } from "@/lib/data";

const categories = ["전체","한식","분식","카페","편의점","마트","병원","약국","세탁소","ATM","생활용품"];

function PlacesContent() {
  const params = useSearchParams();
  const initialCategory = params.get("category") ?? "전체";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : "전체");
  const [soloOnly, setSoloOnly] = useState(params.get("filter") === "solo");
  const [openOnly, setOpenOnly] = useState(false);
  const [sort, setSort] = useState<"distance" | "price" | "rating">("distance");

  const filtered = useMemo(() => places
    .filter((place) => category === "전체" || place.category === category)
    .filter((place) => !query || `${place.name} ${place.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase()))
    .filter((place) => !soloOnly || place.soloFriendly)
    .filter((place) => !openOnly || place.isOpen)
    .sort((a,b) => sort === "distance" ? a.distance-b.distance : sort === "price" ? (a.averagePrice ?? 999999)-(b.averagePrice ?? 999999) : b.rating-a.rating), [category, query, soloOnly, openOnly, sort]);

  return (
    <div className="page">
      <PageHeader title="주변 생활 장소" eyebrow="부경대 대연캠퍼스 주변" action={<a className="button button-soft small" href="/map">지도 보기</a>} />
      <div className="toolbar">
        <label className="search-box"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="장소나 태그를 검색해보세요" aria-label="장소 검색" /></label>
        <button className="icon-button" onClick={() => setSort(sort === "distance" ? "price" : sort === "price" ? "rating" : "distance")} aria-label="정렬 기준 변경"><SlidersHorizontal size={19} /></button>
      </div>
      <div className="filter-row">
        {categories.map((item) => <button className={`chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)} key={item}>{item}</button>)}
      </div>
      <div className="filter-row">
        <button className={`chip ${soloOnly ? "active" : ""}`} onClick={() => setSoloOnly(!soloOnly)}>✓ 혼밥 가능</button>
        <button className={`chip ${openOnly ? "active" : ""}`} onClick={() => setOpenOnly(!openOnly)}>● 현재 영업 중</button>
        <button className="chip" onClick={() => setSort("distance")}>도보 10분 우선</button>
        <button className="chip" onClick={() => setSort("price")}>저렴한 순</button>
        <button className="chip" onClick={() => setSort("rating")}>평점순</button>
      </div>
      <p className="notice">ⓘ 아래 장소는 서비스 경험을 위한 개발용 샘플 데이터이며 실제 상호·영업 정보가 아닙니다.</p>
      <div className="places-layout">
        <div className="place-list">
          {filtered.length ? filtered.map((place) => <PlaceCard place={place} key={place.id} />) : <div className="empty-state"><span>🌙</span><h3>조건에 맞는 장소가 없어요</h3><p>필터를 하나씩 줄여 다시 찾아볼까요?</p></div>}
        </div>
        <aside className="map-preview" aria-label="샘플 지도">
          <span className="map-label">{filtered.length}개의 샘플 장소</span>
          <span className="map-road" /><span className="map-road two" />
          {filtered.slice(0,7).map((place,index) => <span className="pin" key={place.id} style={{left:`${15+(index*11)%68}%`,top:`${20+(index*17)%62}%`}}><span>{place.emoji}</span></span>)}
        </aside>
      </div>
    </div>
  );
}

export default function PlacesPage() {
  return <Suspense fallback={<div className="empty-state">장소를 불러오고 있어요…</div>}><PlacesContent /></Suspense>;
}
