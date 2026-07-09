import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function PageHeader({ title, eyebrow, back, action }: { title: string; eyebrow?: string; back?: string; action?: React.ReactNode }) {
  return (
    <header className="page-header">
      <div className="page-header-left">
        {back && <Link href={back} className="icon-button" aria-label="뒤로 가기"><ArrowLeft size={20} /></Link>}
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
        </div>
      </div>
      {action}
    </header>
  );
}
