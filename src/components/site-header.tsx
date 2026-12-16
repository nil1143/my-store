import Link from "next/link";
import { LayoutGrid, User, ShoppingBag } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="container-page grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
        <div className="flex items-center gap-1 justify-self-start sm:gap-6">
          <Link
            href="/"
            className="link-nav inline-flex h-9 min-w-9 items-center gap-2"
          >
            <LayoutGrid size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Categories</span>
          </Link>
          <ThemeToggle />
        </div>
        <Link
          href="/"
          className="font-display text-[0.750rem] font-normal uppercase tracking-[0.26em] sm:text-[1.625rem] sm:tracking-[0.38em]"
        >
          Nil Store
        </Link>

        <div className="flex items-center justify-end sm:gap-6">
          <Link
            href="/"
            className="link-nav inline-flex h-9 min-w-9 items-center justify-center gap-2"
          >
            <User size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Account</span>
          </Link>
          <Link
            href="/"
            className="link-nav inline-flex h-9 min-w-9 items-center justify-center gap-2"
          >
            <ShoppingBag size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
