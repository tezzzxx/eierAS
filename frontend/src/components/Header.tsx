import Link from "next/link";
import { auth } from "@/auth";
import { loggUt } from "@/app/actions";

export async function Header() {
  const session = await auth();

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-md items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-primary text-white"
          >
            E
          </span>
          EIER
        </Link>
        {session?.sub && (
          <form action={loggUt}>
            <button type="submit" className="btn-secondary">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <path d="M16 17l5-5-5-5" />
                <path d="M21 12H9" />
              </svg>
              Logg ut
            </button>
          </form>
        )}
      </div>
    </header>
  );
}
