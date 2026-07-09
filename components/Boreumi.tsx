import { getStage } from "@/lib/data";

export function Boreumi({ day, size = "large", mood = "happy" }: { day: number; size?: "small" | "medium" | "large"; mood?: "happy" | "calm" | "wow" }) {
  const stage = getStage(day);
  return (
    <div className={`boreumi boreumi-${size}`} aria-label={`Day ${stage}의 달토끼 보름이`}>
      <span className="moon-orbit" />
      <span className="ear ear-left" />
      <span className="ear ear-right" />
      <span className="rabbit-head">
        <span className={`eye eye-left ${mood}`} />
        <span className={`eye eye-right ${mood}`} />
        <span className="nose" />
        <span className="cheek cheek-left" />
        <span className="cheek cheek-right" />
      </span>
      <span className="rabbit-body">
        {stage === 1 && <span className="prop backpack">🎒</span>}
        {stage === 7 && <span className="prop map-prop">🗺️</span>}
        {stage === 14 && <span className="prop cup-prop">☕</span>}
        {stage === 21 && <span className="prop leaf-prop">🌿</span>}
        {stage === 30 && <span className="prop home-prop">🏠</span>}
      </span>
      <span className="rabbit-foot foot-left" />
      <span className="rabbit-foot foot-right" />
      <span className="spark spark-one">✦</span>
      <span className="spark spark-two">·</span>
    </div>
  );
}
