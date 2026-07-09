"use client";

import { Check, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { Boreumi } from "@/components/Boreumi";
import { PageHeader } from "@/components/PageHeader";
import { ProgressBar } from "@/components/ProgressBar";
import { useApp } from "@/contexts/AppContext";
import { missions } from "@/lib/data";
import { getGuardianCopy } from "@/lib/journey";

export default function GuidePage() {
  const { day, completedMissions, toggleMission, user } = useApp();
  const guardian = getGuardianCopy(user.guardianType);
  return (
    <div className="page page-narrow">
      <PageHeader title="30일 적응 가이드" eyebrow="나의 첫 달 🌙" />
      <section className="guide-hero">
        <div>
          <p className="eyebrow">새로운 동네가 조금씩 익숙해지고 있어요.</p>
          <h2>Day {day} / 30</h2>
          <p>{completedMissions.length}개의 작은 적응을 완료했어요.</p>
          <ProgressBar day={day} label={false} />
        </div>
        <Boreumi day={day} size="medium" />
      </section>

      <section className="mission-list" aria-label="적응 미션 목록">
        {missions.map((mission) => {
          const locked = mission.day > day;
          const done = completedMissions.includes(mission.id);
          return (
            <article className={`guide-item ${locked ? "locked" : ""}`} key={mission.id}>
              <button className={`guide-check ${done ? "done" : ""}`} disabled={locked} onClick={() => toggleMission(mission.id)} aria-label={`${mission.title} ${done ? "완료 취소" : "완료"}`}>
                {locked ? <LockKeyhole size={18} /> : done ? <Check size={20} /> : mission.icon}
              </button>
              <div className="guide-copy">
                <p className="eyebrow">{locked ? `Day ${mission.day}에 열려요` : done ? "완료했어요" : "오늘 해볼까요?"}</p>
                {!locked && mission.guardianConcern && <p className="mission-dialogue">{guardian.subject}: “{mission.guardianConcern}”</p>}
                <h3>{mission.title}</h3>
                <p>{mission.description}</p>
                {done && mission.completionReply && <p className="mission-reply">보름이: “{mission.completionReply}”</p>}
              </div>
              <div className="day-badge">
                {locked ? "잠김" : <Link href={mission.href}>{mission.action} →</Link>}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
