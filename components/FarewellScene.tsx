import { FarewellGuardianType } from "@/lib/types";
import { getGuardianCopy } from "@/lib/journey";
import { Boreumi } from "./Boreumi";

export function FarewellScene({
  guardianType,
  scene,
}: {
  guardianType: FarewellGuardianType;
  scene: "departure" | "worries" | "arrival" | "ending";
}) {
  const guardian = getGuardianCopy(guardianType);
  const alone = guardianType === "none";

  return (
    <div className={`farewell-scene ${scene}`}>
      {!alone && (
        <div className="guardian-figures" aria-label={`${guardian.subject} 토끼`}>
          {["parents", "family"].includes(guardianType) && <span>🐰</span>}
          <span>{guardianType === "mother" ? "🐰" : guardianType === "lovedOne" ? "🌙" : "🐇"}</span>
        </div>
      )}
      <div className="farewell-boreumi"><Boreumi day={scene === "ending" ? 30 : 1} /></div>
      {scene === "worries" && !alone && (
        <div className="worry-bubbles">
          <span>밥은 꼭 챙겨 먹고.</span>
          <span>현관문 꼭 잠그고.</span>
          <small>보름이: “…응.”</small>
        </div>
      )}
      {scene === "ending" && !alone && (
        <div className="ending-bubble">
          <span>“걱정 안 했다.”</span><small>“…조금 했다.”</small>
        </div>
      )}
    </div>
  );
}
