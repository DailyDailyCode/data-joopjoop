import { Boreumi } from "./Boreumi";

export function ShareCard({ day, ratio, discovered, favorites, missions }: { day:number; ratio:"square"|"story"; discovered:number; favorites:number; missions:number }) {
  return (
    <article id="share-card" className={`share-card ${ratio}`}>
      <div className="share-logo"><span>◒</span> 나의 첫 달</div>
      <div className="share-day">Day {day}<span>/ 30</span></div>
      <p className="share-quote">{day >= 30 ? <>낯선 동네가<br/>내 동네가 되기까지.</> : <>새로운 동네가<br/>내 동네가 되는 중.</>}</p>
      <div className="share-stats">
        <div><strong>{discovered}</strong><small>장소 발견</small></div>
        <div><strong>{favorites}</strong><small>즐겨찾기</small></div>
        <div><strong>{missions}</strong><small>미션 완료</small></div>
      </div>
      <div className="share-bunny"><Boreumi day={day}/></div>
      <div className="share-footer">새로운 동네가, 내 동네가 되기까지. 첫 달.</div>
    </article>
  );
}
