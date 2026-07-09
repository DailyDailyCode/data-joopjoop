"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { formatWon } from "@/lib/utils";

export function BudgetSummary({ onAdd }: { onAdd?: () => void }) {
  const { day, user, transactions } = useApp();
  const spent = transactions.filter((item) => item.type === "expense").reduce((sum,item) => sum+item.amount,0);
  const remaining = user.budget-spent;
  const expected = Math.round((spent/day)*30);
  return (
    <section className="budget-hero">
      <div className="budget-top">
        <div>
          <p className="eyebrow">첫 달 생활비 · Day {day} / 30</p>
          <h2 className="budget-amount">{formatWon(Math.max(0,remaining))}</h2>
          <p>이번 달에 더 사용할 수 있어요.</p>
        </div>
        {onAdd && <button className="button button-moon small" onClick={onAdd}><Plus size={17} /> 지출 추가</button>}
      </div>
      <div className="budget-progress">
        <div className="progress-label"><span>{formatWon(spent)} 사용</span><span>예산 {formatWon(user.budget)}</span></div>
        <div className="progress-track"><span style={{width:`${Math.min(100,(spent/user.budget)*100)}%`}} /></div>
      </div>
      <div className="card-grid" style={{marginTop:18}}>
        <div><small>하루 평균</small><strong>{formatWon(Math.round(spent/day))}</strong></div>
        <div><small>예상 월말</small><strong>{formatWon(expected)}</strong></div>
        <div><small>최근 기록</small><strong>{transactions.length}건</strong></div>
      </div>
    </section>
  );
}
