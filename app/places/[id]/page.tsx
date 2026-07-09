"use client";

import { Clock3, Heart, MapPin, Navigation, Star } from "lucide-react";
import { notFound, useParams } from "next/navigation";
import { useEffect } from "react";
import { PageHeader } from "@/components/PageHeader";
import { PlaceCard } from "@/components/PlaceCard";
import { useApp } from "@/contexts/AppContext";
import { places } from "@/lib/data";
import { formatWon } from "@/lib/utils";

export default function PlaceDetailPage() {
  const params = useParams<{id:string}>();
  const place = places.find((item) => item.id === params.id);
  const { favoritePlaceIds, toggleFavorite, markViewed } = useApp();
  useEffect(() => { if (place) markViewed(place.id); }, [place?.id]);
  if (!place) notFound();
  const favorite = favoritePlaceIds.includes(place.id);
  const related = places.filter((item) => item.id !== place.id && (item.category === place.category || item.soloFriendly)).slice(0,2);

  return (
    <div className="page page-narrow">
      <PageHeader title="장소 상세" eyebrow="개발용 샘플 장소" back="/places" />
      <section className="detail-hero">
        <div className="detail-visual">{place.emoji}</div>
        <div className="detail-copy">
          <p className="eyebrow">{place.category} · 도보 {place.walkingMinutes}분</p>
          <h1>{place.name}</h1>
          <p>{place.description}</p>
          <div className="tags">{place.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
          <div className="detail-actions">
            <button className={`button ${favorite ? "button-moon" : "button-dark"}`} onClick={() => toggleFavorite(place.id)}><Heart size={17} fill={favorite ? "currentColor" : "none"} />{favorite ? "저장했어요" : "저장하기"}</button>
            <a href="/route" className="button button-light"><Navigation size={17} />길 살펴보기</a>
          </div>
        </div>
      </section>
      <div className="detail-grid">
        <article className="detail-info">
          <h3>방문 전 알아두기</h3>
          <div className="detail-row"><MapPin size={18} /><span>{place.address}<br /><small>실제 주소가 아닌 샘플 정보예요.</small></span></div>
          <div className="detail-row"><Clock3 size={18} /><span>{place.openingHours} · {place.isOpen ? "현재 영업 중" : "현재 영업 종료"}</span></div>
          <div className="detail-row"><Star size={18} /><span>{place.rating} ({place.reviewCount}개의 샘플 평가)</span></div>
        </article>
        <article className="detail-info">
          <h3>자취생 한눈에 보기</h3>
          <div className="detail-row"><span>💳</span><span>평균 {place.averagePrice ? formatWon(place.averagePrice) : "가격 정보 없음"}</span></div>
          <div className="detail-row"><span>🍽️</span><span>{place.soloFriendly ? "혼자 방문하기 편해요" : "여럿이 방문하기 좋아요"}</span></div>
          <div className="detail-row"><span>🌏</span><span>{place.foreignerFriendly ? "외국인 친화 표시가 있어요" : "외국어 응대 정보가 없어요"}</span></div>
        </article>
      </div>
      <section className="section">
        <div className="section-heading"><div><h2>근처에서 함께 보기</h2><p>비슷한 조건의 샘플 장소예요.</p></div></div>
        <div className="place-list">{related.map((item) => <PlaceCard place={item} compact key={item.id} />)}</div>
      </section>
    </div>
  );
}
