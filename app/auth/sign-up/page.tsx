"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SignupPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  if (status === "loading") {
    return <p className="mt-20">Loading...</p>;
  }

  if (session) {
    return null;
  }

  return (
    <div className="w-full mt-14 flex px-30 py-20 justify-between items-center">
      <section className="w-1/2 h-full flex items-center">
        <div className="h-140 w-100 flex flex-col justify-center gap-4 px-6 border border-border rounded-lg bg-card">
          <button
            onClick={() =>
              signIn("google", {
                callbackUrl: "/dashboard",
                query: { signup: "true" },
              })
            }
            className="p-2 cursor-pointer border border-border rounded-xl hover:bg-accent transition-colors ease-in-out"
          >
            Continue with Google
          </button>
          <button
            onClick={() =>
              signIn("github", {
                callbackUrl: "/dashboard",
                query: { signup: "true" },
              })
            }
            className="p-2 cursor-pointer border border-border rounded-xl hover:bg-accent transition-colors ease-in-out"
          >
            Continue with GitHub
          </button>
        </div>
      </section>
      <section className="w-1/2 h-full">
        <div className="rounded-2xl overflow-hidden">
          <img
            src="/signup.webp"
            alt="signin"
            className="object-cover w-full h-full"
          />
        </div>
      </section>
    </div>
  );
}
