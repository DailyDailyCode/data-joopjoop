"use client";

import { Download, Link2, Share2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { FarewellScene } from "@/components/FarewellScene";
import { PageHeader } from "@/components/PageHeader";
import { getShareCopy, ShareCard, ShareCategory, ShareTone } from "@/components/ShareCard";
import { useApp } from "@/contexts/AppContext";
import { places } from "@/lib/data";
import { getGuardianCopy, getJourneyStats } from "@/lib/journey";

type Ratio = "square" | "story";
const categoryLabels: { value: ShareCategory; label: string }[] = [
  { value: "record", label: "나의 첫 달" },
  { value: "guardian", label: "부모님께 자랑" },
  { value: "social", label: "SNS 공유" },
];
const toneLabels: { value: ShareTone; label: string }[] = [
  { value: "warm", label: "따뜻하게" },
  { value: "funny", label: "웃기게" },
  { value: "emotional", label: "감성적으로" },
];

function ShareContent() {
  const params = useSearchParams();
  const { day, user, viewedPlaceIds, favoritePlaceIds, completedMissions, transactions, recordGuardianShare } = useApp();
  const requestedCategory = params.get("category");
  const [category, setCategory] = useState<ShareCategory>(requestedCategory === "guardian" ? "guardian" : "record");
  const [tone, setTone] = useState<ShareTone>("warm");
  const [ratio, setRatio] = useState<Ratio>("square");
  const [toast, setToast] = useState("");
  const guardian = getGuardianCopy(user.guardianType);
  const stats = getJourneyStats(places, viewedPlaceIds, favoritePlaceIds, completedMissions, transactions);
  const copy = getShareCopy(day, category, tone, user.guardianType);

  const createImage = async () => {
    const width = 1080;
    const height = ratio === "story" ? 1920 : 1080;
    const canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas를 사용할 수 없습니다.");
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, tone === "funny" ? "#fff8d8" : "#fffef9");
    gradient.addColorStop(.65, category === "guardian" ? "#e8f7ef" : "#e6f6f0");
    gradient.addColorStop(1, "#ffefad");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, width, height);
    const top = ratio === "story" ? 150 : 90;
    ctx.fillStyle = "#1f3440"; ctx.font = "800 44px system-ui"; ctx.fillText("◒  첫 달", 90, top);
    ctx.fillStyle = "#287d6c"; ctx.font = "800 30px system-ui"; ctx.fillText(copy.kicker, 90, top + 90);
    ctx.fillStyle = "#1f3440"; ctx.font = "900 140px system-ui"; ctx.fillText(`Day ${day}`, 90, top + 270);
    ctx.font = "800 54px system-ui";
    copy.title.split("\n").forEach((line, index) => ctx.fillText(line, 90, top + 410 + index * 76));
    const statsY = ratio === "story" ? 1050 : 700;
    const items = category === "guardian"
      ? [["약국", stats.hasSavedPharmacy ? "완료" : "확인 중"], ["마트", stats.hasSavedMart ? "완료" : "확인 중"], ["생활비", stats.hasTrackedBudget ? "기록 중" : "시작 전"]]
      : [["장소 발견", stats.discovered], ["즐겨찾기", stats.favorites], ["미션 완료", stats.missions]];
    items.forEach(([label, value], index) => {
      const x = 90 + index * 300;
      ctx.fillStyle = "rgba(255,255,255,.78)"; ctx.beginPath(); ctx.roundRect(x, statsY, 260, 130, 28); ctx.fill();
      ctx.fillStyle = "#1f3440"; ctx.font = "900 38px system-ui"; ctx.fillText(String(value), x + 25, statsY + 55);
      ctx.fillStyle = "#6d7a7f"; ctx.font = "600 23px system-ui"; ctx.fillText(String(label), x + 25, statsY + 96);
    });
    ctx.fillStyle = "#287d6c"; ctx.font = "700 24px system-ui"; ctx.fillText(copy.footer.slice(0, 46), 90, height - 80);
    return new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("이미지 생성 실패")), "image/png"));
  };

  const download = async () => {
    const blob = await createImage(); const url = URL.createObjectURL(blob); const link = document.createElement("a");
    link.href = url; link.download = `first-moon-day-${day}-${category}-${ratio}.png`; link.click(); URL.revokeObjectURL(url);
    setToast("공유 카드를 이미지로 저장했어요.");
  };
  const share = async () => {
    const blob = await createImage();
    const file = new File([blob], `first-moon-day-${day}.png`, { type: "image/png" });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ title: "보름이의 첫 달", text: copy.title.replace("\n", " "), files: [file] });
      if (category === "guardian") recordGuardianShare();
    } else await download();
  };
  const copyLink = async () => { await navigator.clipboard.writeText(window.location.href); setToast("링크를 복사했어요."); };

  return (
    <div className="page page-narrow">
      <PageHeader title={category === "guardian" ? `${guardian.share}` : "나의 첫 달 공유하기"} eyebrow={`Day ${day}의 기록`} back="/" />
      {day >= 30 && category === "guardian" && (
        <section className="day30-story">
          <div><span>30일 전</span><p>작은 가방 하나를 들고<br />처음 집을 떠났어요.</p></div>
          <div><span>그때는</span><p>밥 먹을 곳도, 장 볼 곳도,<br />아프면 갈 곳도 몰랐어요.</p></div>
          <div><span>그리고 지금</span><p><strong>{stats.discovered}곳</strong>을 발견하고 <strong>{stats.missions}개</strong>의<br />적응 미션을 완료했어요.</p></div>
        </section>
      )}
      <div className="share-category-tabs">{categoryLabels.map((item) => <button className={category === item.value ? "active" : ""} onClick={() => setCategory(item.value)} key={item.value}>{item.value === "guardian" && user.guardianType === "none" ? "소중한 사람에게" : item.label}</button>)}</div>
      <div className="share-layout">
        <div className="share-controls">
          {category === "guardian" && day >= 30 && <div className="tone-picker">{toneLabels.map((item) => <button className={`chip ${tone === item.value ? "active" : ""}`} onClick={() => setTone(item.value)} key={item.value}>{item.label}</button>)}</div>}
          <div className="share-tabs"><button className={ratio === "square" ? "active" : ""} onClick={() => setRatio("square")}>1:1 피드</button><button className={ratio === "story" ? "active" : ""} onClick={() => setRatio("story")}>9:16 스토리</button></div>
          <article className="info-card"><span className="label">{copy.kicker}</span><strong className="share-copy-preview">{copy.title}</strong><small>{copy.footer}</small></article>
          <button className="button block" onClick={share}><Share2 size={18} />{category === "guardian" ? `${guardian.audience} 보내기` : "공유하기"}</button>
          <div className="field-row"><button className="button button-soft" onClick={download}><Download size={17} />이미지 저장</button><button className="button button-ghost" onClick={copyLink}><Link2 size={17} />링크 복사</button></div>
          <p className="privacy-note">정확한 주소·현재 위치·상세 거래 내역은 카드에 포함하지 않아요. 공유는 버튼을 눌렀을 때만 시작됩니다.</p>
        </div>
        <div className="share-card-frame"><ShareCard day={day} ratio={ratio} category={category} tone={tone} guardianType={user.guardianType} {...stats} /></div>
      </div>
      {day >= 30 && category === "guardian" && (
        <section className="day30-ending">
          <p className="eyebrow">그리고, 메시지가 도착한 곳에서는</p>
          <FarewellScene guardianType={user.guardianType} scene="ending" />
          <h2>처음 혼자 보낸 한 달을<br />무사히 잘 보냈어요.</h2>
          <p>새로운 동네가, 내 동네가 되기까지. <strong>첫 달.</strong></p>
        </section>
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default function SharePage() {
  return <Suspense fallback={<div className="empty-state">공유 카드를 준비하고 있어요…</div>}><ShareContent /></Suspense>;
}
