"use client";

import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PlaceCard } from "@/components/PlaceCard";
import { useApp } from "@/contexts/AppContext";
import { places } from "@/lib/data";

export default function FavoritesPage() {
  const { favoritePlaceIds } = useApp();
  const favorites = places.filter((place)=>favoritePlaceIds.includes(place.id));
  return (
    <div className="page page-narrow">
      <PageHeader title="저장한 장소" eyebrow="나만의 생활 반경" back="/profile" />
      {favorites.length ? <div className="place-list">{favorites.map((place)=><PlaceCard place={place} key={place.id} />)}</div> : <div className="empty-state"><span>💛</span><h3>아직 저장한 장소가 없어요</h3><p>마음에 드는 장소를 하나씩 모아볼까요?</p><Link href="/places" className="button button-soft" style={{marginTop:16}}>주변 둘러보기</Link></div>}
    </div>
  );
}
