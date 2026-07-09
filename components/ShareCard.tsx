import { FarewellGuardianType } from "@/lib/types";
import { getGuardianCopy } from "@/lib/journey";
import { Boreumi } from "./Boreumi";

export type ShareCategory = "record" | "guardian" | "social";
export type ShareTone = "warm" | "funny" | "emotional";

export function getShareCopy(day: number, category: ShareCategory, tone: ShareTone, guardianType: FarewellGuardianType) {
  const guardian = getGuardianCopy(guardianType);
  if (category !== "guardian") {
    return {
      kicker: category === "social" ? "나의 첫 달" : "첫 달 기록",
      title: day >= 30 ? "낯선 동네가\n내 동네가 되기까지." : "새로운 동네가\n내 동네가 되는 중.",
      footer: category === "social" ? "#첫달 #자취생활 #독립일기" : "오늘도 하나씩, 혼자 사는 법을 배우는 중.",
    };
  }
  if (day >= 30 && tone === "funny") return { kicker: "독립 생존 보고", title: "자녀가 독립 30일 동안\n무사히 생존했습니다.", footer: "밥 먹음 · 약국 알아둠 · 아직 잘 살고 있음" };
  if (day >= 30 && tone === "emotional") return { kicker: "나의 첫 달", title: `낯선 동네가 내 동네가 되었어요.\n${guardian.subject}, 나 잘 독립했어.`, footer: "집을 떠난 첫날부터, 내 동네가 생기는 30일까지." };
  if (day >= 30) return { kicker: "나의 첫 달 완료", title: `${guardian.subject}.\n나 잘 독립했어.`, footer: "그러니까 너무 걱정하지 마. 나 생각보다 잘 살고 있어." };
  if (day >= 21) return { kicker: "독립 21일 차", title: `${guardian.subject},\n나 이제 내 동네 생겼어.`, footer: "생각보다 제법 잘 살고 있음 🐇" };
  if (day >= 14) return { kicker: "독립 14일 차", title: "나 이제 좀\n적응한 것 같아!", footer: "그리고 아직 잘 살아있음 🐇" };
  return { kicker: "첫 생존 보고", title: `${guardian.subject},\n나 첫 일주일 잘 보냈어!`, footer: "밥도 잘 먹고 있으니까 너무 걱정하지 마." };
}

export function ShareCard({
  day, ratio, discovered, favorites, missions, category, tone, guardianType, hasSavedPharmacy, hasSavedMart, hasTrackedBudget,
}: {
  day: number;
  ratio: "square" | "story";
  discovered: number;
  favorites: number;
  missions: number;
  category: ShareCategory;
  tone: ShareTone;
  guardianType: FarewellGuardianType;
  hasSavedPharmacy: boolean;
  hasSavedMart: boolean;
  hasTrackedBudget: boolean;
}) {
  const copy = getShareCopy(day, category, tone, guardianType);
  return (
    <article id="share-card" className={`share-card ${ratio} category-${category} tone-${tone}`}>
      <div className="share-logo"><span>◒</span> 첫 달</div>
      <p className="share-kicker">{copy.kicker}</p>
      <div className="share-day">Day {day}<span>/ 30</span></div>
      <p className="share-quote">{copy.title.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</p>
      {category === "guardian" ? (
        <div className="survival-card-list">
          <span>{hasSavedPharmacy ? "✓" : "○"} 약국 알아둠</span>
          <span>{hasSavedMart ? "✓" : "○"} 마트 찾음</span>
          <span>{hasTrackedBudget ? "✓" : "○"} 생활비 관리 중</span>
        </div>
      ) : (
        <div className="share-stats">
          <div><strong>{discovered}</strong><small>장소 발견</small></div>
          <div><strong>{favorites}</strong><small>즐겨찾기</small></div>
          <div><strong>{missions}</strong><small>미션 완료</small></div>
        </div>
      )}
      <div className="share-bunny"><Boreumi day={day} /></div>
      <div className="share-footer">{copy.footer}</div>
    </article>
  );
}
