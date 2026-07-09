"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Boreumi } from "@/components/Boreumi";
import { FarewellScene } from "@/components/FarewellScene";
import { Logo } from "@/components/Logo";
import { useApp } from "@/contexts/AppContext";
import { getGuardianCopy, guardianOptions } from "@/lib/journey";
import { FarewellGuardianType } from "@/lib/types";
import { dateDaysAgo } from "@/lib/utils";

const personas = ["타지역에서 온 대학생", "처음 자취하는 사람", "외국인 유학생", "새로운 도시로 이사 온 사람", "기타"];
const needs = ["저렴한 음식점", "혼밥 장소", "마트", "병원 및 약국", "안심 이동", "생활비 관리", "생활 편의시설"];

export default function OnboardingPage() {
  const router = useRouter();
  const { user, updateUser } = useApp();
  const [step, setStep] = useState(0);
  const [guardianType, setGuardianType] = useState<FarewellGuardianType>(user.guardianType ?? "none");
  const [moveInDate, setMoveInDate] = useState(user.moveInDate || dateDaysAgo(0));
  const [persona, setPersona] = useState(user.persona || personas[0]);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>(user.needs);
  const [budget, setBudget] = useState(String(user.budget || 600000));
  const guardian = getGuardianCopy(guardianType);
  const content = [
    { title: "누가 보름이의 첫 독립을\n배웅해줄까요?", lead: "원하지 않으면 혼자 시작해도 괜찮아요. 이 선택은 언제든 바꿀 수 있어요." },
    { title: "오늘은 보름이가\n처음으로 집을 떠나는 날이에요.", lead: "익숙한 집을 떠나 새로운 동네에서 혼자 살아보려고 해요." },
    { title: "출발 전,\n마지막 잔소리 시간.", lead: guardianType === "none" ? "챙길 것만 한 번 더 확인하고 씩씩하게 출발해요." : `${guardian.subject}의 걱정에는 현실적인 이유가 조금씩 담겨 있어요.` },
    { title: "처음이라 조금 무섭지만,\n한번 잘 살아볼게요.", lead: guardianType === "none" ? "작은 가방을 메고 새로운 동네로 출발해요." : `${guardian.subject}도 걱정되지만 보름이를 믿어보기로 했어요.` },
    { title: "새로운 동네에는\n언제 오셨나요?", lead: "이 날짜를 기준으로 Day 1부터 Day 30까지의 여정을 만들어요." },
    { title: "어떤 첫 달을\n시작하고 있나요?", lead: "상황에 맞는 장소와 작은 적응 미션을 보여드릴게요." },
    { title: "지금 가장 필요한 것은\n무엇인가요?", lead: "여러 개를 골라도 좋아요. 언제든 바꿀 수 있어요." },
    { title: "첫 달 생활비 목표가\n있나요?", lead: "복잡한 가계부 대신 남은 금액과 소비 속도를 알려드려요." },
    { title: "준비 완료! 🌙", lead: "오늘부터 보름이와 함께\n혼자 사는 법을 하나씩 배워볼까요?" },
  ];

  const toggleNeed = (need: string) => setSelectedNeeds((current) => current.includes(need) ? current.filter((item) => item !== need) : [...current, need]);
  const finish = () => {
    updateUser({ moveInDate, persona, needs: selectedNeeds, budget: Number(budget) || 600000, onboarded: true, guardianType });
    router.push("/");
  };

  return (
    <div className="onboarding-shell">
      <aside className="onboarding-art">
        <div className="art-copy"><Logo /><h2>집을 떠난 첫날부터,<br />내 동네가 생기는 30일까지.</h2></div>
        {step >= 1 && step <= 3 ? <FarewellScene guardianType={guardianType} scene={step === 1 ? "departure" : step === 2 ? "worries" : "arrival"} /> : <Boreumi day={step === 8 ? 30 : 1} />}
      </aside>
      <section className="onboarding-panel">
        <div className="onboarding-content">
          <div className="onboarding-dots">{content.map((_, index) => <span className={index === step ? "active" : ""} key={index} />)}</div>
          <span className="step-count">{step < 4 ? "보름이의 첫 독립" : `${step - 3} / 5`}</span>
          <h1>{content[step].title}</h1>
          <p className="lead">{content[step].lead}</p>

          {step === 0 && <div className="guardian-grid">{guardianOptions.map((item) => <button className={`guardian-choice ${guardianType === item.value ? "selected" : ""}`} onClick={() => setGuardianType(item.value)} key={item.value}><span>{item.emoji}</span>{item.label}</button>)}</div>}
          {step === 0 && <button className="skip-link" onClick={() => { setGuardianType("none"); setStep(1); }}>선택하지 않고 건너뛰기</button>}
          {step >= 1 && step <= 3 && <div className="mobile-farewell"><FarewellScene guardianType={guardianType} scene={step === 1 ? "departure" : step === 2 ? "worries" : "arrival"} /></div>}
          {step === 4 && <div className="field"><label htmlFor="move-date">이사 온 날짜</label><input id="move-date" type="date" value={moveInDate} max={new Date().toISOString().slice(0, 10)} onChange={(event) => setMoveInDate(event.target.value)} /></div>}
          {step === 5 && <div className="choice-grid">{personas.map((item) => <button className={`choice ${persona === item ? "selected" : ""}`} onClick={() => setPersona(item)} key={item}>{item}</button>)}</div>}
          {step === 6 && <div className="choice-grid two">{needs.map((item) => <button className={`choice ${selectedNeeds.includes(item) ? "selected" : ""}`} onClick={() => toggleNeed(item)} key={item}>{selectedNeeds.includes(item) ? "✓ " : ""}{item}</button>)}</div>}
          {step === 7 && <div className="field"><label htmlFor="budget">한 달 예산</label><input id="budget" type="number" min="0" step="10000" value={budget} onChange={(event) => setBudget(event.target.value)} placeholder="600000" /></div>}
          {step === 8 && <div className="message-banner"><Boreumi day={1} size="small" /><p className="bubble">“혼자 살아도, 혼자는 아니니까. 하나씩 천천히 알아가요.”</p></div>}

          <div className="step-actions">
            {step > 0 && <button className="button button-ghost" onClick={() => setStep(step - 1)}><ArrowLeft size={17} />이전</button>}
            <button className="button" onClick={() => step === 8 ? finish() : setStep(step + 1)}>
              {step === 0 ? "배웅 이야기 시작하기" : step === 1 ? "마지막 잔소리 듣기" : step === 2 ? "새로운 동네로 떠나기 🌙" : step === 8 ? "나의 첫 달 시작하기" : "다음"}<ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
