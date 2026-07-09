import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { FarewellGuardianType } from "@/lib/types";
import { getGuardianCopy } from "@/lib/journey";

export function SurvivalReport({
  guardianType,
  completedMissions,
  hasTrackedBudget,
}: {
  guardianType: FarewellGuardianType;
  completedMissions: number;
  hasTrackedBudget: boolean;
}) {
  const guardian = getGuardianCopy(guardianType);
  return (
    <article className="survival-report">
      <div className="survival-report-title">
        <span>🐇</span>
        <div><p className="eyebrow">오늘의 생존 보고</p><h2>{guardian.audience}<br />자랑할 게 생겼어요.</h2></div>
      </div>
      <div className="survival-checks">
        <span><Check size={14} /> 밥 잘 챙기기</span>
        <span><Check size={14} /> 미션 {completedMissions}개 완료</span>
        <span className={hasTrackedBudget ? "" : "muted"}><Check size={14} /> 생활비 기록</span>
      </div>
      <Link href="/share?category=guardian" className="button button-light block">{guardian.share}<ArrowRight size={17} /></Link>
    </article>
  );
}
