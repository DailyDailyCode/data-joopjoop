"use client";

import { Heart, MapPin, Star } from "lucide-react";
import Link from "next/link";
import { Place } from "@/lib/types";
import { useApp } from "@/contexts/AppContext";
import { formatWon } from "@/lib/utils";

export function PlaceCard({ place, compact = false }: { place: Place; compact?: boolean }) {
  const { favoritePlaceIds, toggleFavorite } = useApp();
  const favorite = favoritePlaceIds.includes(place.id);
  return (
    <article className={`place-card ${compact ? "compact" : ""}`}>
      <Link href={`/places/${place.id}`} className="place-visual" aria-label={`${place.name} 상세 보기`}>
        <span>{place.emoji}</span>
        <small>{place.category}</small>
      </Link>
      <div className="place-content">
        <div className="place-title-row">
          <div>
            <p className="eyebrow">{place.category} · 도보 {place.walkingMinutes}분</p>
            <h3><Link href={`/places/${place.id}`}>{place.name}</Link></h3>
          </div>
          <button className={`heart-button ${favorite ? "saved" : ""}`} onClick={() => toggleFavorite(place.id)} aria-label={favorite ? "즐겨찾기 해제" : "즐겨찾기 추가"}><Heart size={19} fill={favorite ? "currentColor" : "none"} /></button>
        </div>
        {!compact && <p className="place-description">{place.description}</p>}
        <div className="place-meta">
          {place.averagePrice && <strong>{formatWon(place.averagePrice)}</strong>}
          <span><Star size={14} fill="currentColor" /> {place.rating}</span>
          <span><MapPin size={14} /> {place.distance}m</span>
        </div>
        <div className="tags">{place.tags.slice(0, compact ? 2 : 3).map((tag) => <span key={tag}>#{tag}</span>)}</div>
      </div>
    </article>
  );
}
