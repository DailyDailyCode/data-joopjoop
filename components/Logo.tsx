import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="첫 달 홈">
      <span className="logo-mark">◒</span>
      <span>첫 달</span>
    </Link>
  );
}
