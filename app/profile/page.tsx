"use client";

import { ChevronRight, Heart, Map, RotateCcw, Share2, WalletCards } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ProgressBar } from "@/components/ProgressBar";
import { useApp } from "@/contexts/AppContext";
import { getGuardianCopy } from "@/lib/journey";

export default function ProfilePage() {
  const router=useRouter();
  const {user,day,favoritePlaceIds,completedMissions,resetApp}=useApp();
  const guardian = getGuardianCopy(user.guardianType);
  const reset=()=>{if(window.confirm("샘플 상태로 되돌릴까요? 저장한 내용이 초기화됩니다.")){resetApp();router.refresh();}};
  return (
    <div className="page page-narrow">
      <PageHeader title="내 첫 달" eyebrow="보름이와 함께한 기록" />
      <section className="profile-card">
        <div className="profile-avatar">🌙</div>
        <div style={{flex:1}}><h2>{user.name}님</h2><p>{user.persona} · Day {day} / 30</p><div style={{marginTop:14}}><ProgressBar day={day} label={false}/></div></div>
      </section>
      <div className="card-grid section">
        <article className="info-card"><span className="label">저장한 장소</span><strong>{favoritePlaceIds.length}곳</strong></article>
        <article className="info-card"><span className="label">완료한 미션</span><strong>{completedMissions.length}개</strong></article>
        <article className="info-card"><span className="label">첫 달 진행</span><strong>{Math.round(day/30*100)}%</strong></article>
      </div>
      <section className="settings-list">
        <Link href="/favorites" className="setting-row"><span><Heart size={18} style={{display:"inline",marginRight:11}}/>저장한 장소<small>나만의 생활 반경에 담긴 곳</small></span><ChevronRight size={18}/></Link>
        <Link href="/map" className="setting-row"><span><Map size={18} style={{display:"inline",marginRight:11}}/>생활 반경 보기<small>살펴본 장소로 만든 샘플 지도</small></span><ChevronRight size={18}/></Link>
        <Link href="/budget" className="setting-row"><span><WalletCards size={18} style={{display:"inline",marginRight:11}}/>생활비 설정<small>이번 달 예산 {user.budget.toLocaleString("ko-KR")}원</small></span><ChevronRight size={18}/></Link>
        <Link href="/share" className="setting-row"><span><Share2 size={18} style={{display:"inline",marginRight:11}}/>나의 첫 달 공유<small>스토리와 피드 카드 만들기</small></span><ChevronRight size={18}/></Link>
        <Link href="/share?category=guardian" className="setting-row"><span>🐇 &nbsp;{guardian.share}<small>주소와 상세 거래 없이 안부 전하기</small></span><ChevronRight size={18}/></Link>
        <Link href="/onboarding" className="setting-row"><span>⚙️ &nbsp;첫 달 설정 다시 보기<small>이사 날짜와 관심사 바꾸기</small></span><ChevronRight size={18}/></Link>
        <button className="setting-row" onClick={reset}><span><RotateCcw size={18} style={{display:"inline",marginRight:11}}/>샘플 데이터 초기화<small>처음 제공된 상태로 되돌리기</small></span><ChevronRight size={18}/></button>
      </section>
      <p style={{textAlign:"center",margin:"24px 0",color:"var(--muted)",fontSize:12}}>새로운 동네가, 내 동네가 되기까지. 첫 달.</p>
    </div>
  );
}
