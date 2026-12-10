"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function Retry() {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      className="button button-outline"
      disabled={pending}
      onClick={() => start(() => router.refresh())}
    >
      {pending ? "Reloading…" : "Try again"}
    </button>
  );
}
