"use client";

import { Check, ChevronRight, CircleCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { Boreumi } from "@/components/Boreumi";
import { ProgressBar } from "@/components/ProgressBar";
import { SurvivalReport } from "@/components/SurvivalReport";
import { useApp } from "@/contexts/AppContext";
import { getStage, missions, places, stageCopy } from "@/lib/data";
import { getCurrentMission, getGuardianCopy, getJourneyStats } from "@/lib/journey";
import { formatWon } from "@/lib/utils";

const quickLinks = [
  { icon:"🍚", title:"만원 이하 혼밥", note:"부담 없는 한 끼", href:"/places?filter=solo" },
  { icon:"🛒", title:"가까운 마트", note:"도보 10분 안", href:"/places?category=마트" },
  { icon:"💊", title:"병원·약국", note:"미리 알아두기", href:"/places?category=약국" },
  { icon:"🧺", title:"생활 편의", note:"세탁소와 ATM", href:"/places?category=세탁소" },
];

export default function Home() {
  const { user, day, completedMissions, toggleMission, transactions, viewedPlaceIds, favoritePlaceIds } = useApp();
  const currentMission = getCurrentMission(missions, day, completedMissions);
  const guardian = getGuardianCopy(user.guardianType);
  const journeyStats = getJourneyStats(places, viewedPlaceIds, favoritePlaceIds, completedMissions, transactions);
  const stage = getStage(day);
  const spent = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const remaining = user.budget - spent;

  return (
    <div className="page">
      <section className="hero-grid">
        <article className="hero-card">
          <div className="hero-topline">
            <div className="status-pill"><span className="status-dot" /> {user.name}님의 첫 달</div>
            <Link href="/share" className="icon-button" aria-label="공유 카드 만들기"><Sparkles size={18} /></Link>
          </div>
          <div className="hero-copy">
            <p>새로운 동네에서의</p>
            <h1 className="day-title">Day {day}<small>/ 30</small></h1>
            <p className="hero-subtitle">{30 - day > 0 ? `첫 달 적응까지 ${30 - day}일 남았어요.` : "첫 달을 모두 보냈어요. 🌕"}</p>
          </div>
          <div className="hero-character"><Boreumi day={day} /></div>
          <div className="hero-progress"><ProgressBar day={day} /></div>
        </article>

        <article className="mission-card">
          <p className="eyebrow">🌙 오늘의 적응 미션</p>
          <div className="mission-icon">{currentMission.icon}</div>
          {currentMission.guardianConcern && <p className="guardian-concern"><span>{guardian.subject}</span> “{currentMission.guardianConcern}”</p>}
          <h2>{currentMission.title}</h2>
          <p>{currentMission.description}<br />오늘 하나만 알아가도 충분해요.</p>
          <div className="mission-actions">
            <Link href={currentMission.href} className="button button-light">{currentMission.action}<ChevronRight size={17} /></Link>
            <button
              className={`button mission-done ${completedMissions.includes(currentMission.id) ? "active" : ""}`}
              onClick={() => toggleMission(currentMission.id)}
              aria-label="미션 완료 표시"
            ><Check size={20} /></button>
          </div>
        </article>
      </section>

      {(completedMissions.length > 0 || [7,14,21,30].includes(day)) && (
        <section className="section">
          <SurvivalReport guardianType={user.guardianType} completedMissions={completedMissions.length} hasTrackedBudget={journeyStats.hasTrackedBudget} />
        </section>
      )}

      <div className="message-banner">
        <Boreumi day={day} size="small" />
        <p className="bubble">“{stageCopy[stage].message}”</p>
      </div>

      <section className="section">
        <div className="section-heading">
          <div><h2>오늘 알아두면 좋은 곳</h2><p>자취 첫 주에 자주 찾게 되는 장소예요.</p></div>
          <Link href="/places" className="text-link">전체 보기 →</Link>
        </div>
        <div className="quick-grid">
          {quickLinks.map((item) => (
            <Link href={item.href} className="quick-link" key={item.title}>
              <span>{item.icon}</span><div><strong>{item.title}</strong><small>{item.note}</small></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><h2>첫 달 한눈에 보기</h2><p>조금씩 내 생활의 모양이 생기고 있어요.</p></div>
          <Link href="/budget" className="text-link">생활비 보기 →</Link>
        </div>
        <div className="card-grid">
          <article className="info-card"><span className="label">이번 달 사용</span><strong>{formatWon(spent)}</strong><small>{remaining >= 0 ? `예산 ${formatWon(remaining)} 남음` : `예산 ${formatWon(Math.abs(remaining))} 초과`}</small></article>
          <article className="info-card"><span className="label">발견한 장소</span><strong>{viewedPlaceIds.length}곳</strong><small>조금씩 생활 반경이 생기고 있어요</small></article>
          <article className="info-card"><span className="label">완료한 미션</span><strong>{completedMissions.length}개</strong><small><CircleCheck size={12} style={{display:"inline",marginRight:3}} />첫 달 적응 진행 중</small></article>
        </div>
      </section>
    </div>
  );
}
