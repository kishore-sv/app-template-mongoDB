"use client";

import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/auth/sign-in");
    }
  }, [status, router]);

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="mt-16">
      <h1>dashboard</h1>
      <p>Welcome, {session.user?.name}</p>
      <img src={session.user?.image || ""} alt="profile" />
      <button onClick={() => signOut()}>Logout</button>
    </div>
  );
}
