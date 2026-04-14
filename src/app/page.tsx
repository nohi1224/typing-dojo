"use client";

import dynamic from "next/dynamic";

const TypingApp = dynamic(() => import("@/components/TypingApp"), { ssr: false });

export default function Home() {
  return <TypingApp />;
}
