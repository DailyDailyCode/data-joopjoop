"use client";

import { BudgetSummary } from "@/components/BudgetSummary";
import { PageHeader } from "@/components/PageHeader";
import { useApp } from "@/contexts/AppContext";
import { formatWon } from "@/lib/utils";

export default function StatisticsPage() {
  const { transactions } = useApp();
  const expenses = transactions.filter((item)=>item.type==="expense");
  const max = Math.max(...expenses.slice(0,7).map((item)=>item.amount),1);
  return (
    <div className="page page-narrow">
      <PageHeader title="소비 분석" eyebrow="보름이의 생활비 한마디" back="/budget" />
      <BudgetSummary />
      <section className="analysis-card section">
        <div className="section-heading"><div><h2>최근 지출 흐름</h2><p>큰 금액보다 반복되는 습관을 살펴봐요.</p></div></div>
        <div className="bar-chart">
          {expenses.slice(0,7).reverse().map((item)=><div className="bar-item" key={item.id}><small>{formatWon(item.amount).replace("원","")}</small><div className="bar" style={{height:`${Math.max(8,(item.amount/max)*100)}%`}}/><span>{item.date.slice(5)}</span></div>)}
        </div>
      </section>
      <div className="card-grid section">
        <article className="info-card"><span className="label">가장 큰 지출</span><strong>{formatWon(max)}</strong><small>한 번의 지출 기준</small></article>
        <article className="info-card"><span className="label">식비 기록</span><strong>{expenses.filter((item)=>item.category==="식비").length}번</strong><small>이번 달 식사 횟수</small></article>
        <article className="info-card"><span className="label">기록 습관</span><strong>{Math.min(7,new Set(expenses.map((item)=>item.date)).size)}일</strong><small>작은 기록이 이어지고 있어요</small></article>
      </div>
    </div>
  );
}
