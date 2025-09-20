"use client";

import Link from "next/link";
import ToggleThemeButton from "./toggleThemeButton";
import { signOut, useSession } from "next-auth/react";

export default function NavBar() {
  const { data: session, status } = useSession();

  return (
    <nav className="w-full h-16 py-3 px-20 flex justify-between items-center bg-sidebar border-b border-border fixed top-0 backdrop-blur-2xl">
      <section>
        <Link href="/">Home</Link>
      </section>
      <section className="flex items-center gap-3">
        <ToggleThemeButton />
        {status === "loading" ? null : session ? (
          <div className="flex gap-2">
            <Link href="/dashboard">Get Started</Link>
            <button onClick={() => signOut()}>Logout</button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link href="/auth/sign-in">Sign in</Link>
            <Link href="/auth/sign-up">Sign up</Link>
          </div>
        )}
      </section>
    </nav>
  );
}
