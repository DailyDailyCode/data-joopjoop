import Link from "next/link";

export default function NotFound() {
  return <div className="page page-narrow empty-state"><span>🌙</span><h3>이 페이지는 아직 달 뒤에 숨어 있어요</h3><p>첫 달 홈에서 다시 시작해볼까요?</p><Link href="/" className="button button-soft" style={{marginTop:16}}>홈으로 가기</Link></div>;
}
