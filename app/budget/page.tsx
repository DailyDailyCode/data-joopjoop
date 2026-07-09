"use client";

import { Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { BudgetSummary } from "@/components/BudgetSummary";
import { PageHeader } from "@/components/PageHeader";
import { useApp } from "@/contexts/AppContext";
import { Transaction } from "@/lib/types";
import { formatWon } from "@/lib/utils";

const categoryEmoji: Record<Transaction["category"],string> = { 식비:"🍚", 교통:"🚌", 생활:"🧺", 카페:"☕", 기타:"🌙" };
const categoryColors: Record<Transaction["category"],string> = { 식비:"#63b9a5", 교통:"#9db6da", 생활:"#ffd96a", 카페:"#ef9d8b", 기타:"#d9dedb" };

export default function BudgetPage() {
  const { transactions, addTransaction, deleteTransaction } = useApp();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Transaction["category"]>("식비");
  const expenses = transactions.filter((item) => item.type === "expense");
  const totals = useMemo(() => Object.entries(expenses.reduce<Record<string,number>>((acc,item) => ({...acc,[item.category]:(acc[item.category]??0)+item.amount}),{})).sort((a,b)=>b[1]-a[1]), [expenses]);
  const total = expenses.reduce((sum,item)=>sum+item.amount,0);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || Number(amount) <= 0) return;
    addTransaction({title:title.trim(),amount:Number(amount),category,date:new Date().toISOString().slice(0,10),type:"expense"});
    setTitle(""); setAmount(""); setOpen(false);
  };

  return (
    <div className="page">
      <PageHeader title="첫 달 생활비" eyebrow="복잡하지 않게, 지금 흐름만" action={<Link href="/budget/statistics" className="button button-soft small">소비 분석</Link>} />
      <BudgetSummary onAdd={() => setOpen(true)} />
      <div className="budget-grid">
        <section className="transaction-list">
          <div className="section-heading"><h3>최근 지출</h3><button className="text-link" onClick={() => setOpen(true)}>+ 직접 추가</button></div>
          {expenses.length ? expenses.slice(0,12).map((transaction) => (
            <div className="transaction-row" key={transaction.id}>
              <span className="category-icon">{categoryEmoji[transaction.category]}</span>
              <div><h4>{transaction.title}</h4><small>{transaction.date} · {transaction.category}</small></div>
              <strong>-{formatWon(transaction.amount)}</strong>
              <button className="delete-button" onClick={() => deleteTransaction(transaction.id)} aria-label={`${transaction.title} 삭제`}><Trash2 size={15} /></button>
            </div>
          )) : <div className="empty-state"><span>🧾</span><h3>아직 기록이 없어요</h3><p>오늘 쓴 금액 하나부터 가볍게 적어봐요.</p></div>}
        </section>
        <aside className="analysis-card">
          <h3>무엇에 가장 많이 썼을까요?</h3>
          <div className="donut-wrap" style={{position:"relative"}}>
            <div className="donut"><div className="donut-label"><strong>{formatWon(total)}</strong><small>전체 지출</small></div></div>
          </div>
          <div className="legend">
            {totals.map(([name,value]) => <div className="legend-row" key={name}><span className="legend-dot" style={{background:categoryColors[name as Transaction["category"]]}} /><span>{name}</span><strong>{formatWon(value)}</strong></div>)}
          </div>
          <div className="message-banner" style={{marginTop:22}}>
            <span>🐇</span><p className="bubble">“이번 주에는 {totals[0]?.[0] ?? "아직"}에 가장 많이 썼어요!”</p>
          </div>
        </aside>
      </div>

      {open && <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
        <form className="modal" onSubmit={submit}>
          <h2>오늘의 지출 추가</h2>
          <div className="form-grid">
            <div className="field"><label htmlFor="expense-title">어디에 썼나요?</label><input id="expense-title" value={title} onChange={(event)=>setTitle(event.target.value)} placeholder="예: 캠퍼스 한끼" autoFocus /></div>
            <div className="field-row">
              <div className="field"><label htmlFor="expense-amount">금액</label><input id="expense-amount" type="number" min="1" value={amount} onChange={(event)=>setAmount(event.target.value)} placeholder="6500" /></div>
              <div className="field"><label htmlFor="expense-category">카테고리</label><select id="expense-category" value={category} onChange={(event)=>setCategory(event.target.value as Transaction["category"])}>{Object.keys(categoryEmoji).map((name)=><option key={name}>{name}</option>)}</select></div>
            </div>
          </div>
          <div className="modal-actions"><button type="button" className="button button-ghost" onClick={()=>setOpen(false)}>취소</button><button className="button"><Plus size={17} />기록하기</button></div>
        </form>
      </div>}
    </div>
  );
}
